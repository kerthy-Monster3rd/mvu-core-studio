import type {
  AbortControllerLike,
  FloorStatus,
  HostAdapter,
  SchedulerLike,
  StageCue,
  SubApiRequest,
  SubApiResponse
} from "@mvu/protocol";
import { createLogicalAbortController } from "@mvu/protocol";
import { createWalEntry } from "@mvu/kernel";
import { createCoreStatsRefPlugin } from "@mvu/plugin-core-stats-ref";
import { createBrowserWalStore, mountMvuShadowShell } from "@mvu/ui";
import type { ShellMessage } from "@mvu/ui";
import {
  createMockScenarioController,
  createScriptedMockResponder
} from "./scenario.js";

export type {
  MockTurnOutcome,
  MockScenarioControllerOptions,
  MockScenarioController
} from "./scenario.js";
export {
  createScriptedMockResponder,
  createMockScenarioController
} from "./scenario.js";

export interface MockHostState {
  readonly promptContexts: ReadonlyMap<string, string>;
  readonly saveCount: number;
}

export interface CreateMockHostAdapterOptions {
  readonly responder?: (req: SubApiRequest) => Promise<SubApiResponse>;
  readonly scheduler?: SchedulerLike;
}

export function createMockHostAdapter(
  options: CreateMockHostAdapterOptions = {}
): HostAdapter & { getSnapshot(): MockHostState } {
  const promptContexts = new Map<string, string>();
  let saveCount = 0;

  const scheduler: SchedulerLike = options.scheduler ?? {
    now: () => Date.now(),
    setTimeout: (cb, ms) => globalThis.setTimeout(cb, ms),
    clearTimeout: handle => {
      if (typeof handle === "number") {
        globalThis.clearTimeout(handle);
      }
    }
  };

  const responder = options.responder ?? createScriptedMockResponder();

  return {
    hostId: "host-mock",
    scheduler,
    setPromptContext(key: string, value: string): void {
      if (value === "") {
        promptContexts.delete(key);
      } else {
        promptContexts.set(key, value);
      }
    },
    async requestSubApi(req: SubApiRequest): Promise<SubApiResponse> {
      return responder(req);
    },
    async saveChat(): Promise<void> {
      saveCount++;
    },
    createAbortController(): AbortControllerLike {
      return createLogicalAbortController();
    },
    dispose(): void {
      promptContexts.clear();
    },
    getSnapshot(): MockHostState {
      return {
        promptContexts: new Map(promptContexts),
        saveCount
      };
    }
  };
}

export function bootHostMock(): (() => void) | null {
  if (typeof document === "undefined" || !document.body) {
    return null;
  }
  const adapter = createMockHostAdapter();
  const plugin = createCoreStatsRefPlugin();
  const walStore = createBrowserWalStore();
  const scenario = createMockScenarioController({
    host: adapter
  });
  scenario.registerPlugin(plugin);

  const mockChatId = "mock-preview-chat";
  let lastCues: readonly StageCue[] = [];
  let syncStatus: FloorStatus = "idle";
  let walNotice: string | null = `WAL: ${walStore.getBackend()}`;
  let uiMessages: ShellMessage[] = [
    {
      id: "welcome-1",
      role: "system",
      text: "**M3 全屏手机 RPG 离线预览已就绪**\n- 支持安全 Markdown（LRU-60 缓存）与窗口化折叠\n- 可输入关键词 `heavy`、`heal`、`[think_noise]`、`[break_json]` 实测同步、清洗、失败重试与抽屉诊断"
    },
    {
      id: "welcome-2",
      role: "assistant",
      status: "committed",
      text: `1 号参考插件 \`${plugin.id} v${plugin.version}\` 已挂载：\n> ${scenario.getActiveSummary()}`
    }
  ];

  const syncShell = () => {
    const summary = scenario.getActiveSummary();
    shell.update({
      messages: [...uiMessages],
      stageSummary: summary,
      stageCues: lastCues,
      syncStatus,
      pluginSummaries: { [plugin.id]: summary },
      diagnostics: scenario.getDiagnostics(),
      walNotice
    });
  };

  const persistLatestWal = async () => {
    const floors = scenario.getFloors();
    const last = floors[floors.length - 1];
    if (last && last.role === "assistant" && last.status === "committed" && last.state) {
      const entry = createWalEntry(
        mockChatId,
        last.sendDate ?? new Date().toISOString(),
        last.content,
        last.state,
        adapter.scheduler.now()
      );
      await walStore.append(entry);
      walNotice = `WAL 已写入 (${walStore.getBackend()})`;
    }
  };

  const shell = mountMvuShadowShell(document.body, {
    hostLabel: "Host Mock · M3 手机 RPG 预览",
    initialExpanded: true,
    messages: uiMessages,
    stageSummary: scenario.getActiveSummary(),
    syncStatus,
    pluginSummaries: { [plugin.id]: scenario.getActiveSummary() },
    diagnostics: [],
    walNotice,
    onSend: text => {
      uiMessages = [
        ...uiMessages,
        { id: `u-${Date.now()}-${uiMessages.length}`, role: "user", text }
      ];
      syncStatus = "syncing_state";
      syncShell();

      void scenario.submitAssistantTurn(text).then(async outcome => {
        syncStatus = outcome.status;
        lastCues = outcome.cues;
        const replyBody =
          outcome.status === "committed"
            ? `**剧情推演完成**：${text}\n\n> 当前状态：${outcome.summary}`
            : `**状态同步失败**（已保留最近已提交快照作为回注基线，可点顶部或卡片上的「重试」或在抽屉查看诊断）`;
        uiMessages = [
          ...uiMessages,
          {
            id: `a-${outcome.turnUid}-${outcome.swipeUid}`,
            role: "assistant",
            turnUid: outcome.turnUid,
            status: outcome.status,
            text: replyBody
          }
        ];
        if (outcome.status === "committed") {
          await persistLatestWal();
        }
        syncShell();
      });
    },
    onSwipe: () => {
      const floors = scenario.getFloors();
      const lastFloor = floors[floors.length - 1];
      if (!lastFloor) return;
      syncStatus = "syncing_state";
      syncShell();
      void scenario
        .swipeAssistantFloor(lastFloor.turnUid, `重刷分支 · ${lastFloor.content}`, {
          debounced: false
        })
        .then(async outcome => {
          syncStatus = outcome.status;
          lastCues = outcome.cues;
          uiMessages = [
            ...uiMessages,
            {
              id: `swipe-${outcome.turnUid}-${outcome.swipeUid}`,
              role: "assistant",
              turnUid: outcome.turnUid,
              status: outcome.status,
              text: `**重刷完成** (${outcome.swipeUid})：${outcome.summary}`
            }
          ];
          if (outcome.status === "committed") {
            await persistLatestWal();
          }
          syncShell();
        });
    },
    onRetryFailed: turnUid => {
      if (!turnUid) return;
      syncStatus = "syncing_state";
      syncShell();
      void scenario.retryFailedFloor(turnUid).then(async outcome => {
        syncStatus = outcome.status;
        lastCues = outcome.cues;
        uiMessages = uiMessages.map(m =>
          m.turnUid === turnUid
            ? {
                ...m,
                status: outcome.status,
                text:
                  outcome.status === "committed"
                    ? `**重试成功**：${outcome.summary}`
                    : m.text
              }
            : m
        );
        if (outcome.status === "committed") {
          await persistLatestWal();
        }
        syncShell();
      });
    },
    onClearDiagnostics: () => {
      scenario.clearDiagnostics();
      syncShell();
    }
  });

  return () => {
    scenario.dispose();
    walStore.dispose();
    shell.dispose();
    adapter.dispose();
  };
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      bootHostMock();
    });
  } else {
    bootHostMock();
  }
}
