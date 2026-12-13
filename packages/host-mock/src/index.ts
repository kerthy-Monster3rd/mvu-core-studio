import type {
  AbortControllerLike,
  HostAdapter,
  SchedulerLike,
  SubApiRequest,
  SubApiResponse
} from "@mvu/protocol";
import { createLogicalAbortController } from "@mvu/protocol";
import { createCoreStatsRefPlugin } from "@mvu/plugin-core-stats-ref";
import { mountMvuShadowShell } from "@mvu/ui";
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
  const scenario = createMockScenarioController({
    host: adapter
  });
  scenario.registerPlugin(plugin);
  const initialSummary = scenario.getActiveSummary();
  const shell = mountMvuShadowShell(document.body, {
    hostLabel: "Host Mock · M2 副 API 离线预览",
    initialExpanded: true,
    stageSummary: initialSummary,
    initialMessages: [
      {
        id: "welcome-1",
        role: "system",
        text: "M2 离线预览已就绪：已接入副 API 清洗管道 + 内核提交。可输入关键词 heavy / heal / [think_noise] / [break_json] 测试。"
      },
      {
        id: "welcome-2",
        role: "assistant",
        text: `1 号参考插件 (${plugin.id} v${plugin.version}) 已挂载：${initialSummary}`
      }
    ],
    onSend: text => {
      void scenario.submitAssistantTurn(text);
    }
  });

  return () => {
    scenario.dispose();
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
