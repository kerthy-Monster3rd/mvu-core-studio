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

export interface MockHostState {
  readonly promptContexts: ReadonlyMap<string, string>;
  readonly saveCount: number;
}

export function createMockHostAdapter(): HostAdapter & { getSnapshot(): MockHostState } {
  const promptContexts = new Map<string, string>();
  let saveCount = 0;

  const scheduler: SchedulerLike = {
    now: () => Date.now(),
    setTimeout: (cb, ms) => globalThis.setTimeout(cb, ms),
    clearTimeout: handle => {
      if (typeof handle === "number") {
        globalThis.clearTimeout(handle);
      }
    }
  };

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
      if (req.signal.aborted) {
        throw new Error("Mock sub-API request aborted");
      }
      return {
        rawText: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: 0 } } }),
        channel: "mock"
      };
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
  const initialStats = plugin.initialState();
  const shell = mountMvuShadowShell(document.body, {
    hostLabel: "Host Mock · GitHub Pages 手机预览",
    initialExpanded: true,
    stageSummary: plugin.formatSummary(initialStats),
    initialMessages: [
      {
        id: "welcome-1",
        role: "system",
        text: "M0 离线预览已就绪：全样式隔离于 ShadowRoot，零 rem 单位，支持 360–430px 竖屏零溢出。"
      },
      {
        id: "welcome-2",
        role: "assistant",
        text: `1 号参考插件 (${plugin.id} v${plugin.version}) 已挂载：${plugin.formatSummary(initialStats)}`
      }
    ],
    onSend: text => {
      adapter.setPromptContext("mvu_core_studio", `Last action: ${text}`);
    }
  });

  return () => {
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
