import { CUSTOM_VIEW_SOCKET_VERSION } from "@mvu/protocol";
import type {
  CustomViewBridge,
  CustomViewMountTarget,
  CustomViewRenderer,
  CustomViewSlot,
} from "@mvu/protocol";
import { createFreeDrawStudio } from "./freeDrawStudio.js";
import type {
  WorkshopShellController,
  WorkshopShellOptions,
} from "./types.js";
import { createWorkshopShell } from "./workshopShell.js";
import type { WorkshopShellDeps } from "./workshopShell.js";
import {
  createStudioDialog,
  createWorkshopLayout,
} from "./workshopTemplate.js";

export const STUDIO_PAINT_VIEW_ID = "view-studio-paint" as const;
export const STUDIO_PAINT_PLUGIN_ID = "studio-paint" as const;

export function createDefaultWorkshopDeps(): WorkshopShellDeps {
  return {
    createLayout: (doc, opts) => {
      const refs = createWorkshopLayout(doc, {
        title: opts?.title,
        embedded: true,
        showCloseButton: Boolean(opts?.onClose),
        onClose: opts?.onClose,
      });
      return {
        root: refs.root,
        tabsHost: refs.tabBar,
        bodyHost: refs.workspaceSlot,
        statusEl: refs.statusBar,
        destroy: refs.destroy,
      };
    },
    createDialog: (doc, host) => createStudioDialog(doc, host ?? doc.body),
    createFreeDraw: (opts) => createFreeDrawStudio(opts),
  };
}

/**
 * Creates a complete, wired 1D pixel workshop controller combining
 * workshopTemplate, freeDrawStudio, and workshopShell.
 */
export function createStudioPaintWorkshop(
  options: WorkshopShellOptions = {}
): WorkshopShellController {
  return createWorkshopShell(options, createDefaultWorkshopDeps());
}

/**
 * Async lazy-loader helper for on-demand workshop instantiation without
 * pulling @mvu/studio-paint into the core host-st initial bundle.
 */
export async function loadStudioPaintWorkshop(
  options: WorkshopShellOptions = {}
): Promise<WorkshopShellController> {
  return createStudioPaintWorkshop(options);
}

export interface StudioPaintCustomViewOptions extends WorkshopShellOptions {
  readonly viewId?: string;
  readonly pluginId?: string;
  readonly slot?: CustomViewSlot;
  readonly title?: string;
  readonly controller?: WorkshopShellController;
}

/**
 * Implements the V2 CustomViewRenderer socket (default slot: "drawer_tab")
 * for mounting the Shadow-DOM-safe 1D pixel workshop with full VRAM cleanup.
 */
export function createStudioPaintCustomView(
  options: StudioPaintCustomViewOptions = {}
): CustomViewRenderer {
  let ownedController: WorkshopShellController | null = null;
  let activeCleanup: (() => void) | null = null;

  const unmount = (): void => {
    if (activeCleanup) {
      activeCleanup();
      activeCleanup = null;
    }
    if (ownedController) {
      ownedController.dispose();
      ownedController = null;
    }
  };

  const mount = (
    container: CustomViewMountTarget,
    bridge: CustomViewBridge
  ): (() => void) => {
    unmount();

    const hostEl = container as HTMLElement;
    const doc = hostEl.ownerDocument;
    const controller =
      options.controller ??
      createStudioPaintWorkshop({
        ...options,
        doc,
      });
    if (!options.controller) {
      ownedController = controller;
    }

    const unmountShell = controller.mount(hostEl);
    const unsubBridge = bridge.subscribe(() => {
      // Keep bridge subscription alive for future host state sync
    });

    const cleanup = (): void => {
      unsubBridge();
      unmountShell();
    };

    activeCleanup = cleanup;
    return cleanup;
  };

  return {
    id: options.viewId ?? STUDIO_PAINT_VIEW_ID,
    pluginId: options.pluginId ?? STUDIO_PAINT_PLUGIN_ID,
    slot: options.slot ?? "drawer_tab",
    title: options.title ?? "1D 像素工坊",
    socketVersion: CUSTOM_VIEW_SOCKET_VERSION,
    mount,
    unmount,
  };
}
