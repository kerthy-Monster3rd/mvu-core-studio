import { useEffect, useRef, useState } from "react";
import { CUSTOM_VIEW_SOCKET_VERSION } from "@mvu/protocol";
import type {
  CustomViewBridge,
  CustomViewDispatchResult,
  CustomViewRenderer,
  CustomViewSlot,
} from "@mvu/protocol";

export interface CustomViewRegistry {
  register(renderer: CustomViewRenderer): () => void;
  unregister(rendererId: string): boolean;
  getById(rendererId: string): CustomViewRenderer | undefined;
  listBySlot(slot: CustomViewSlot): readonly CustomViewRenderer[];
  listAll(): readonly CustomViewRenderer[];
  clear(): void;
}

export function createCustomViewRegistry(
  initialRenderers: readonly CustomViewRenderer[] = [],
): CustomViewRegistry {
  const map = new Map<string, CustomViewRenderer>();
  for (const r of initialRenderers) {
    map.set(r.id, r);
  }

  return {
    register(renderer: CustomViewRenderer): () => void {
      map.set(renderer.id, renderer);
      return () => {
        if (map.get(renderer.id) === renderer) {
          map.delete(renderer.id);
        }
      };
    },
    unregister(rendererId: string): boolean {
      return map.delete(rendererId);
    },
    getById(rendererId: string): CustomViewRenderer | undefined {
      return map.get(rendererId);
    },
    listBySlot(slot: CustomViewSlot): readonly CustomViewRenderer[] {
      return [...map.values()].filter((r) => r.slot === slot);
    },
    listAll(): readonly CustomViewRenderer[] {
      return [...map.values()];
    },
    clear(): void {
      map.clear();
    },
  };
}

export interface CreateStaticCustomViewBridgeOptions {
  readonly pluginId: string;
  readonly slot: CustomViewSlot;
  readonly getSnapshot: () => Readonly<Record<string, unknown>>;
  readonly dispatchAction?: (
    pluginId: string,
    actionType: string,
    params?: Readonly<Record<string, unknown>>,
  ) => CustomViewDispatchResult;
  readonly subscribe?: (listener: () => void) => () => void;
}

export function createCustomViewBridge(
  options: CreateStaticCustomViewBridgeOptions,
): CustomViewBridge {
  return {
    pluginId: options.pluginId,
    slot: options.slot,
    getSnapshot: () => options.getSnapshot(),
    getPluginState: () => options.getSnapshot()[options.pluginId],
    dispatchAction(
      actionType: string,
      params?: Readonly<Record<string, unknown>>,
    ): CustomViewDispatchResult {
      if (!options.dispatchAction) {
        return { ok: false, reason: "CustomViewHost has no dispatchAction handler wired." };
      }
      return options.dispatchAction(options.pluginId, actionType, params);
    },
    subscribe(listener: () => void): () => void {
      if (!options.subscribe) {
        return () => {};
      }
      return options.subscribe(listener);
    },
  };
}

export interface CustomViewHostProps {
  readonly renderer: CustomViewRenderer;
  readonly bridge: CustomViewBridge;
  readonly className?: string;
}

/**
 * Safely mounts a CustomViewRenderer inside Shadow DOM ("stage" or "drawer_tab" slot).
 * Isolates mount/unmount exceptions so third-party views can never crash the shell.
 */
export function CustomViewHost(props: CustomViewHostProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mountError, setMountError] = useState<string | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    setMountError(null);
    const socketVer = props.renderer.socketVersion ?? CUSTOM_VIEW_SOCKET_VERSION;
    if (socketVer !== CUSTOM_VIEW_SOCKET_VERSION) {
      setMountError(`不支持的视图插座版本: v${String(socketVer)}`);
      return;
    }

    let cleanup: (() => void) | undefined;
    try {
      const mountResult = props.renderer.mount(el, props.bridge);
      if (typeof mountResult === "function") {
        cleanup = mountResult;
      }
    } catch (err) {
      setMountError(err instanceof Error ? err.message : "自定义视图挂载失败");
    }

    return () => {
      if (typeof cleanup === "function") {
        try {
          cleanup();
        } catch {
          // Isolate unmount errors
        }
      }
      if (typeof props.renderer.unmount === "function") {
        try {
          props.renderer.unmount();
        } catch {
          // Isolate unmount errors
        }
      }
      el.replaceChildren();
    };
  }, [props.renderer, props.bridge]);

  return (
    <div
      className={`mvu-cview-host mvu-cview-slot-${props.renderer.slot}${props.className ? ` ${props.className}` : ""}`}
      data-mvu-custom-view={props.renderer.id}
      data-mvu-custom-view-slot={props.renderer.slot}
      data-mvu-custom-view-plugin={props.renderer.pluginId}
    >
      {mountError ? (
        <div className="mvu-cview-error" data-mvu-custom-view-error="true">
          视图「{props.renderer.title}」异常：{mountError}
        </div>
      ) : null}
      <div ref={containerRef} className="mvu-cview-mount" />
    </div>
  );
}
