import { describe, it, expect } from "vitest";
import { createMvuBasePlugin } from "@mvu/plugin-mvu-base";
import { createD20CombatPlugin } from "@mvu/plugin-d20-combat";
import { createItemsEconomyPlugin } from "@mvu/plugin-items-economy";
import { createAtlasPlugin } from "@mvu/plugin-atlas";
import { createMemoryCodexPlugin } from "@mvu/plugin-memory-codex";
import {
  createBrowserColdBlobStore,
  exportPortableSave,
  importPortableSave
} from "@mvu/ui";
import {
  createMemoryLlmSessionStore,
  createMockHostAdapter,
  createMockScenarioController,
  createOpenAiCompatiblePrimaryTransport,
  createOpenAiCompatibleSubApiTransport,
  createStagedDraftPersistenceStore,
  validateLlmEndpointUrl
} from "./index.js";
import type { FetchLike } from "./index.js";

describe("STEP-06 standalone parity E2E", () => {
  it("validates LLM endpoint URLs strictly and keeps session API keys memory-only", () => {
    expect(validateLlmEndpointUrl("http://localhost:11434/v1/")).toEqual({
      ok: true,
      normalizedUrl: "http://localhost:11434/v1"
    });
    expect(validateLlmEndpointUrl("https://api.example.com/v1").ok).toBe(true);
    expect(validateLlmEndpointUrl("javascript:alert(1)").ok).toBe(false);
    expect(validateLlmEndpointUrl("file:///etc/passwd").ok).toBe(false);
    expect(validateLlmEndpointUrl("not-a-url").ok).toBe(false);

    const store = createMemoryLlmSessionStore({
      mode: "openai_compatible",
      primaryBaseUrl: "http://localhost:11434/v1",
      primaryModel: "qwen2.5",
      primarySessionApiKey: "sk-ephemeral-session-key"
    });

    const pub = store.getPublicConfig();
    expect(pub.hasPrimaryKey).toBe(true);
    expect(JSON.stringify(pub)).not.toContain("sk-ephemeral-session-key");
    expect(store.getPrimaryEndpoint().sessionApiKey).toBe("sk-ephemeral-session-key");

    store.clearSessionKeys();
    expect(store.getPublicConfig().hasPrimaryKey).toBe(false);
    expect(store.getPrimaryEndpoint().sessionApiKey).toBeUndefined();
  });

  it("runs full OpenAI-compatible primary + sub-API E2E loop, dynamic realms, StagedDraft recovery, and .mvusave.json cross-session transfer", async () => {
    const requestedUrls: string[] = [];
    const authHeaders: Array<string | undefined> = [];

    const mockFetch: FetchLike = async (url, init) => {
      requestedUrls.push(url);
      const headers = init?.headers as Record<string, string> | undefined;
      authHeaders.push(headers?.Authorization);
      const bodyStr = typeof init?.body === "string" ? init.body : "{}";
      const parsed = JSON.parse(bodyStr) as {
        messages: Array<{ role: string; content: string }>;
      };
      const sysPrompt = parsed.messages[0]?.content ?? "";

      // Sub-API extraction calls include strict JSON delta instructions
      if (sysPrompt.includes("deltas") || sysPrompt.includes("JSON")) {
        return {
          ok: true,
          status: 200,
          statusText: "OK",
          async text() {
            return JSON.stringify({
              model: "mock-sub-model",
              choices: [
                {
                  message: {
                    content: JSON.stringify({
                      deltas: {
                        "mvu-base": {
                          env: { location: "黑雾酒馆", time: "21:30" }
                        },
                        "atlas": {
                          location: "黑雾酒馆",
                          locationSummary: "微弱油灯映照的避风港",
                          loreEvents: [
                            { name: "黑雾酒馆", text: "微弱油灯映照的避风港" }
                          ]
                        },
                        "memory-codex": {
                          entries: [
                            {
                              title: "初入黑雾酒馆",
                              summary: "在黑雾酒馆听闻北境遗迹异动",
                              keywords: ["黑雾酒馆", "北境遗迹"],
                              importance: 3
                            }
                          ]
                        }
                      }
                    })
                  }
                }
              ]
            });
          }
        };
      }

      // Primary story LLM response
      return {
        ok: true,
        status: 200,
        statusText: "OK",
        async text() {
          return JSON.stringify({
            model: "mock-primary-model",
            choices: [
              {
                message: {
                  content: "你推开黑雾酒馆的木门，壁炉的火光驱散了寒意。酒保低声提起北境遗迹的异动。"
                }
              }
            ]
          });
        }
      };
    };

    const llmStore = createMemoryLlmSessionStore({
      mode: "openai_compatible",
      primaryBaseUrl: "http://127.0.0.1:8080/v1",
      primaryModel: "mock-primary-model",
      primarySessionApiKey: "sk-test-memory-only",
      useSeparateSubApi: true,
      subApiBaseUrl: "http://127.0.0.1:8081/v1",
      subApiModel: "mock-sub-model"
    });

    const primaryTransport = createOpenAiCompatiblePrimaryTransport(
      () => llmStore.getPrimaryEndpoint(),
      mockFetch
    );
    const subApiTransport = createOpenAiCompatibleSubApiTransport(
      () => llmStore.getSubApiEndpoint(),
      mockFetch
    );

    const host = createMockHostAdapter({ responder: subApiTransport });
    const scenario = createMockScenarioController({ host, debounceMs: 0 });
    scenario.registerPlugin(createMvuBasePlugin());
    scenario.registerPlugin(createD20CombatPlugin());
    scenario.registerPlugin(createItemsEconomyPlugin());
    scenario.registerPlugin(createAtlasPlugin());
    scenario.registerPlugin(createMemoryCodexPlugin());

    // Disable d20-combat and verify it is excluded from active modules
    const toggleRes = scenario.setModuleEnabled("d20-combat", false);
    expect(toggleRes.ok).toBe(true);
    expect(scenario.getModuleToggles()["d20-combat"]).toBe(false);

    // Run real primary -> sub-API -> kernel commit loop
    const turn = await scenario.submitPrimaryUserTurn("推门进入黑雾酒馆打听情报", primaryTransport);
    expect(turn.assistantText).toContain("黑雾酒馆");
    expect(turn.outcome.status).toBe("committed");
    expect(requestedUrls).toEqual([
      "http://127.0.0.1:8080/v1/chat/completions",
      "http://127.0.0.1:8081/v1/chat/completions"
    ]);
    expect(authHeaders).toEqual([
      "Bearer sk-test-memory-only",
      "Bearer sk-test-memory-only"
    ]);
    expect(scenario.getPluginSummaries()["atlas"]).toContain("黑雾酒馆");
    expect(scenario.getPluginSummaries()["memory-codex"]).toContain("初入黑雾酒馆");

    // Dispatch a 0-token action (buy_item) and persist StagedDraft for refresh recovery
    const actionRes = scenario.dispatchAction("items-economy", "buy_item", {
      itemName: "回复药水",
      unitPrice: 10,
      qty: 1
    });
    expect(actionRes.ok).toBe(true);

    // Create a dynamic realm and verify realm scope switching
    const realm = scenario.createDynamicRealm("午夜规则怪谈", {
      rulesPrompt: "午夜十二点后不要回头"
    });
    expect(scenario.getActiveRealm()?.realmId).toBe(realm.realmId);
    expect(scenario.assemblePromptContext("怪谈").combinedPrompt).toContain("午夜十二点后不要回头");

    const draftStore = createStagedDraftPersistenceStore({ forceMemory: true });
    draftStore.save("chat-e2e-1", scenario.serializeStagedDraft());

    // Simulate page refresh recovery into a fresh controller
    const latestEnv = scenario.getLatestCommittedEnvelope();
    expect(latestEnv).not.toBeNull();
    const coldBlobStoreA = createBrowserColdBlobStore({ forceMemoryFallback: true });
    const exported = await exportPortableSave(
      {
        chatId: "chat-e2e-1",
        title: "黑雾酒馆实测",
        worldDomain: scenario.getWorldDomain(),
        floors: scenario.getFloors(),
        messages: [
          { id: "u1", role: "user", text: "推门进入黑雾酒馆打听情报" },
          {
            id: "a1",
            role: "assistant",
            text: turn.assistantText,
            turnUid: turn.outcome.turnUid,
            status: "committed"
          }
        ],
        moduleToggles: scenario.getModuleToggles(),
        realms: scenario.listRealms(),
        activeRealmId: scenario.getActiveRealm()?.realmId ?? null,
        stagedDraft: scenario.getStagedDraft()
      },
      coldBlobStoreA
    );

    // Ensure zero API keys ever leak into .mvusave.json
    expect(exported.json).not.toContain("sk-test-memory-only");

    // Import into a brand-new session & verify lossless restoration
    const coldBlobStoreB = createBrowserColdBlobStore({ forceMemoryFallback: true });
    const imported = await importPortableSave(exported.json, coldBlobStoreB);
    expect(imported.ok).toBe(true);

    const host2 = createMockHostAdapter({ responder: subApiTransport });
    const scenario2 = createMockScenarioController({ host: host2, debounceMs: 0 });
    scenario2.registerPlugin(createMvuBasePlugin());
    scenario2.registerPlugin(createD20CombatPlugin());
    scenario2.registerPlugin(createItemsEconomyPlugin());
    scenario2.registerPlugin(createAtlasPlugin());
    scenario2.registerPlugin(createMemoryCodexPlugin());

    if (imported.ok) {
      scenario2.restoreFromPortableSave(imported.data);
    }

    expect(scenario2.getFloors()).toHaveLength(1);
    expect(scenario2.getModuleToggles()["d20-combat"]).toBe(false);
    expect(scenario2.getActiveRealm()?.name).toBe("午夜规则怪谈");
    expect(scenario2.getStagedDraft()?.pendingFacts).toHaveLength(1);
    expect(scenario2.getPluginSummaries()["atlas"]).toContain("黑雾酒馆");

    // Verify StagedDraft refresh recovery helper restores compatible draft and discards stale ones
    const restoredDraft = draftStore.restoreIntoManager(
      "chat-e2e-1",
      scenario2.getKernelEngine().getStagedDraftManager(),
      turn.outcome.turnUid,
      turn.outcome.swipeUid
    );
    expect(restoredDraft?.pendingFacts).toHaveLength(1);

    const staleDraft = draftStore.restoreIntoManager(
      "chat-e2e-1",
      scenario2.getKernelEngine().getStagedDraftManager(),
      "turn_other",
      "swipe_other"
    );
    expect(staleDraft).toBeNull();

    scenario.dispose();
    scenario2.dispose();
    coldBlobStoreA.dispose();
    coldBlobStoreB.dispose();
  });
});
