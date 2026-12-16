import { Fragment, createElement } from "react";
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createStructuredTagRegistry } from "@mvu/ui";
import type { StructuredTagRegistry } from "@mvu/ui";
import { createStNativeFloorRenderer, extractNativeFloorCardSegments } from "./stFloorMount.js";

interface RenderedRootRecord {
  readonly container: object;
  readonly htmlHistory: string[];
  unmountCount: number;
}

const rootRecords: RenderedRootRecord[] = [];
const rootRecordByContainer = new WeakMap<object, RenderedRootRecord>();

vi.mock("react-dom/client", () => ({
  createRoot(container: object): Root {
    const record: RenderedRootRecord = {
      container,
      htmlHistory: [],
      unmountCount: 0,
    };
    rootRecords.push(record);
    rootRecordByContainer.set(container, record);

    return {
      render(children: ReactNode): void {
        const html = renderToStaticMarkup(createElement(Fragment, null, children));
        record.htmlHistory.push(html);
      },
      unmount(): void {
        record.unmountCount += 1;
      },
    };
  },
}));

class MockShadowRoot {
  readonly mode: "open" | "closed";
  readonly children: MockElement[] = [];

  constructor(mode: "open" | "closed") {
    this.mode = mode;
  }

  appendChild(child: MockElement): MockElement {
    child.parentNode = null;
    this.children.push(child);
    return child;
  }
}

class MockElement {
  readonly tagName: string;
  id = "";
  className = "";
  textContent = "";
  parentNode: MockElement | null = null;
  shadowRoot: MockShadowRoot | null = null;
  readonly children: MockElement[] = [];
  readonly attributes = new Map<string, string>();
  private readonly isRootConnected: boolean;

  constructor(tagName: string, isRootConnected = false) {
    this.tagName = tagName.toUpperCase();
    this.isRootConnected = isRootConnected;
  }

  get isConnected(): boolean {
    let cur: MockElement | null = this;
    while (cur !== null) {
      if (cur.isRootConnected) return true;
      cur = cur.parentNode;
    }
    return false;
  }

  get nextSibling(): MockElement | null {
    if (!this.parentNode) return null;
    const siblings = this.parentNode.children;
    const idx = siblings.indexOf(this);
    if (idx < 0 || idx + 1 >= siblings.length) return null;
    return siblings[idx + 1] ?? null;
  }

  setAttribute(name: string, value: string): void {
    this.attributes.set(name, value);
    if (name === "id") this.id = value;
    if (name === "class") this.className = value;
  }

  getAttribute(name: string): string | null {
    return this.attributes.get(name) ?? null;
  }

  appendChild(child: MockElement): MockElement {
    if (child.parentNode) {
      child.remove();
    }
    child.parentNode = this;
    this.children.push(child);
    return child;
  }

  insertBefore(newNode: MockElement, refNode: MockElement | null): MockElement {
    if (newNode.parentNode) {
      newNode.remove();
    }
    newNode.parentNode = this;
    if (!refNode) {
      this.children.push(newNode);
      return newNode;
    }
    const idx = this.children.indexOf(refNode);
    if (idx < 0) {
      this.children.push(newNode);
    } else {
      this.children.splice(idx, 0, newNode);
    }
    return newNode;
  }

  remove(): void {
    if (!this.parentNode) return;
    const idx = this.parentNode.children.indexOf(this);
    if (idx >= 0) {
      this.parentNode.children.splice(idx, 1);
    }
    this.parentNode = null;
  }

  attachShadow(init: { readonly mode: "open" | "closed" }): MockShadowRoot {
    const shadow = new MockShadowRoot(init.mode);
    this.shadowRoot = shadow;
    return shadow;
  }

  querySelector(selector: string): MockElement | null {
    const mesMatch = /^\.mes\[mesid="(-?\d+)"\]$/.exec(selector);
    if (mesMatch) {
      const targetId = mesMatch[1];
      return this.findDescendant(
        (el) => el.hasClass("mes") && el.getAttribute("mesid") === targetId,
      );
    }
    if (selector === ".mes_text") {
      return this.findDescendant((el) => el.hasClass("mes_text"));
    }
    const hostMatch = /^\[data-mvu-floor-card-host="(-?\d+)"\]$/.exec(selector);
    if (hostMatch) {
      const targetIdx = hostMatch[1];
      return this.findDescendant((el) => el.getAttribute("data-mvu-floor-card-host") === targetIdx);
    }
    return null;
  }

  private hasClass(name: string): boolean {
    return this.className.split(/\s+/).includes(name);
  }

  private findDescendant(predicate: (el: MockElement) => boolean): MockElement | null {
    for (const child of this.children) {
      if (predicate(child)) return child;
      const nested = child.findDescendant(predicate);
      if (nested) return nested;
    }
    return null;
  }
}

class MockDocument {
  private readonly elementsById = new Map<string, MockElement>();

  registerById(id: string, el: MockElement): void {
    el.setAttribute("id", id);
    this.elementsById.set(id, el);
  }

  getElementById(id: string): MockElement | null {
    return this.elementsById.get(id) ?? null;
  }

  createElement(tagName: string): MockElement {
    return new MockElement(tagName);
  }
}

function createMesNode(
  mesId: number,
  options: { readonly includeMesText?: boolean; readonly trailingSibling?: boolean } = {},
): { readonly mesEl: MockElement; readonly mesTextEl: MockElement | null } {
  const { includeMesText = true, trailingSibling = false } = options;
  const mesEl = new MockElement("div");
  mesEl.setAttribute("class", "mes");
  mesEl.setAttribute("mesid", String(mesId));

  let mesTextEl: MockElement | null = null;
  if (includeMesText) {
    mesTextEl = new MockElement("div");
    mesTextEl.setAttribute("class", "mes_text");
    mesTextEl.textContent = `Original floor ${mesId} text`;
    mesEl.appendChild(mesTextEl);
  }

  if (trailingSibling) {
    const footerEl = new MockElement("div");
    footerEl.setAttribute("class", "mes_footer");
    mesEl.appendChild(footerEl);
  }

  return { mesEl, mesTextEl };
}

function getMountedHostHtml(hostEl: MockElement): string {
  const mountPoint = hostEl.shadowRoot?.children[1];
  if (!mountPoint) return "";
  const record = rootRecordByContainer.get(mountPoint);
  if (!record || record.htmlHistory.length === 0) return "";
  return record.htmlHistory[record.htmlHistory.length - 1] ?? "";
}

const SAMPLE_ALL_TAGS = [
  "你步入灰港酒馆。",
  "<time>第1日 黄昏 18:10 | 灰港码头</time>",
  "<fight>类型：结算 | 项目：拾荒\n变动：金币 +5</fight>",
  "<character>目标：老船长【友方】\n职业：领航员</character>",
  "<director_notes>仅限预设内部使用的导演备注</director_notes>",
].join("\n");

describe("@mvu/host-st stFloorMount", () => {
  let originalDocumentDescriptor: PropertyDescriptor | undefined;
  let mockDoc: MockDocument;
  let chatContainer: MockElement;

  beforeEach(() => {
    rootRecords.length = 0;
    originalDocumentDescriptor = Object.getOwnPropertyDescriptor(globalThis, "document");
    mockDoc = new MockDocument();
    chatContainer = new MockElement("div", true);
    mockDoc.registerById("chat", chatContainer);
    Object.defineProperty(globalThis, "document", {
      value: mockDoc,
      configurable: true,
      writable: true,
    });
  });

  afterEach(() => {
    if (originalDocumentDescriptor) {
      Object.defineProperty(globalThis, "document", originalDocumentDescriptor);
    } else {
      Reflect.deleteProperty(globalThis, "document");
    }
  });

  it("extractNativeFloorCardSegments keeps protocol and custom tags while excluding director_notes", () => {
    const defaultSegments = extractNativeFloorCardSegments(SAMPLE_ALL_TAGS);
    expect(defaultSegments.map((seg) => seg.kind)).toEqual(["time", "fight", "character"]);

    const registry = createStructuredTagRegistry();
    registry.register({
      id: "test-lore-card",
      tagName: "lore_card",
      render: (raw) => createElement("span", { className: "custom-lore" }, raw),
    });

    const withCustom = extractNativeFloorCardSegments(
      `${SAMPLE_ALL_TAGS}\n<lore_card>失落的灯塔日志</lore_card>`,
      registry,
    );
    expect(withCustom.map((seg) => seg.kind)).toEqual(["time", "fight", "character", "custom"]);
  });

  it("mounts Shadow DOM cards beneath .mes_text without mutating .mes_text and renders all tag types", () => {
    const registry = createStructuredTagRegistry();
    registry.register({
      id: "test-lore-card-mount",
      tagName: "lore_card",
      render: (raw, ctx) =>
        createElement("span", { "data-custom-tag": ctx.tagName }, `LORE:${raw}`),
    });

    const { mesEl, mesTextEl } = createMesNode(3, {
      includeMesText: true,
      trailingSibling: true,
    });
    chatContainer.appendChild(mesEl);

    const renderer = createStNativeFloorRenderer(undefined, registry);
    const mounted = renderer.syncFloors(
      [
        {
          messageIndex: 3,
          content: `${SAMPLE_ALL_TAGS}\n<lore_card>潮汐密文</lore_card>`,
        },
      ],
      "hd2d",
    );

    expect(mounted).toBe(1);
    expect(mesTextEl?.textContent).toBe("Original floor 3 text");
    // Host inserted directly after .mes_text and before .mes_footer
    expect(mesEl.children).toHaveLength(3);
    const hostEl = mesEl.children[1];
    expect(hostEl?.getAttribute("data-mvu-floor-card-host")).toBe("3");
    expect(hostEl?.shadowRoot?.mode).toBe("open");
    expect(hostEl?.shadowRoot?.children[0]?.tagName).toBe("STYLE");
    expect(hostEl?.shadowRoot?.children[0]?.textContent).toContain(".mvu-floor-cards");

    if (hostEl) {
      const html = getMountedHostHtml(hostEl);
      expect(html).toContain('data-mvu-theme="hd2d"');
      expect(html).toContain("灰港码头");
      expect(html).toContain("老船长");
      expect(html).toContain('data-custom-tag="lore_card"');
      expect(html).toContain("LORE:潮汐密文");
    }

    renderer.dispose();
  });

  it("renders CustomTagCardFallback when a custom tag is extracted without an active renderer", () => {
    const partialRegistry: StructuredTagRegistry = {
      register: () => {},
      unregister: () => false,
      get: () => null,
      list: () => [
        {
          id: "test-mystery-box",
          tagName: "mystery_box",
          render: () => null,
        },
      ],
    };

    const { mesEl } = createMesNode(1);
    chatContainer.appendChild(mesEl);

    const renderer = createStNativeFloorRenderer(undefined, partialRegistry);
    const mounted = renderer.syncFloors([
      {
        messageIndex: 1,
        content: "<mystery_box>封印内容</mystery_box>",
      },
    ]);

    expect(mounted).toBe(1);
    const hostEl = mesEl.querySelector('[data-mvu-floor-card-host="1"]');
    expect(hostEl).not.toBeNull();
    if (hostEl) {
      const html = getMountedHostHtml(hostEl);
      expect(html).toContain("mystery_box");
      expect(html).toContain("封印内容");
    }

    renderer.dispose();
  });

  it("is idempotent on duplicate syncFloors calls with identical content and theme", () => {
    const { mesEl } = createMesNode(0);
    chatContainer.appendChild(mesEl);

    const renderer = createStNativeFloorRenderer();
    const messages = [{ messageIndex: 0, content: "<time>第2日 清晨 | 港湾</time>" }];

    expect(renderer.syncFloors(messages, "default")).toBe(1);
    const firstHost = mesEl.querySelector('[data-mvu-floor-card-host="0"]');
    expect(rootRecords).toHaveLength(1);
    expect(rootRecords[0]?.unmountCount).toBe(0);

    // Second sync with identical content & theme must reuse the mounted slot
    expect(renderer.syncFloors(messages, "default")).toBe(1);
    const secondHost = mesEl.querySelector('[data-mvu-floor-card-host="0"]');
    expect(secondHost).toBe(firstHost);
    expect(rootRecords).toHaveLength(1);
    expect(rootRecords[0]?.unmountCount).toBe(0);

    renderer.dispose();
  });

  it("re-mounts cleanly when content changes, theme changes, or hostEl is detached from DOM", () => {
    const { mesEl } = createMesNode(2);
    chatContainer.appendChild(mesEl);

    const renderer = createStNativeFloorRenderer();
    expect(
      renderer.syncFloors(
        [{ messageIndex: 2, content: "<time>第1日 08:00 | 营地</time>" }],
        "default",
      ),
    ).toBe(1);
    const initialHost = mesEl.querySelector('[data-mvu-floor-card-host="2"]');
    expect(rootRecords).toHaveLength(1);

    // 1. Content change triggers unmount + remount
    expect(
      renderer.syncFloors(
        [{ messageIndex: 2, content: "<time>第1日 12:00 | 森林</time>" }],
        "default",
      ),
    ).toBe(1);
    expect(rootRecords).toHaveLength(2);
    expect(rootRecords[0]?.unmountCount).toBe(1);
    expect(initialHost?.isConnected).toBe(false);

    // 2. Theme change triggers unmount + remount even with identical content
    expect(
      renderer.syncFloors(
        [{ messageIndex: 2, content: "<time>第1日 12:00 | 森林</time>" }],
        "cyber",
      ),
    ).toBe(1);
    expect(rootRecords).toHaveLength(3);
    expect(rootRecords[1]?.unmountCount).toBe(1);
    const cyberHost = mesEl.querySelector('[data-mvu-floor-card-host="2"]');
    expect(cyberHost).not.toBeNull();
    if (cyberHost) {
      expect(getMountedHostHtml(cyberHost)).toContain('data-mvu-theme="cyber"');
    }

    // 3. External DOM detachment (hostEl.isConnected === false) triggers remount
    cyberHost?.remove();
    expect(cyberHost?.isConnected).toBe(false);
    expect(
      renderer.syncFloors(
        [{ messageIndex: 2, content: "<time>第1日 12:00 | 森林</time>" }],
        "cyber",
      ),
    ).toBe(1);
    expect(rootRecords).toHaveLength(4);
    expect(rootRecords[2]?.unmountCount).toBe(1);
    const remountedHost = mesEl.querySelector('[data-mvu-floor-card-host="2"]');
    expect(remountedHost?.isConnected).toBe(true);

    renderer.dispose();
  });

  it("handles missing container, undefined document, missing .mes nodes, and malformed .mes without .mes_text", () => {
    // Missing container from explicit callback
    const nullContainerRenderer = createStNativeFloorRenderer(() => null);
    expect(
      nullContainerRenderer.syncFloors([{ messageIndex: 0, content: "<time>第1日 | 城门</time>" }]),
    ).toBe(0);

    // Missing .mes[mesid] node is skipped safely; malformed .mes without .mes_text appends directly
    const { mesEl: malformedMes } = createMesNode(5, { includeMesText: false });
    chatContainer.appendChild(malformedMes);

    const renderer = createStNativeFloorRenderer();
    const mounted = renderer.syncFloors([
      { messageIndex: 99, content: "<time>第1日 | 不存在的楼层</time>" },
      { messageIndex: 5, content: "<time>第1日 | 无文本子节点楼层</time>" },
    ]);

    expect(mounted).toBe(1);
    expect(malformedMes.children).toHaveLength(1);
    expect(malformedMes.children[0]?.getAttribute("data-mvu-floor-card-host")).toBe("5");
    renderer.dispose();

    // Default container lookup when globalThis.document is undefined
    Reflect.deleteProperty(globalThis, "document");
    const headlessRenderer = createStNativeFloorRenderer();
    expect(
      headlessRenderer.syncFloors([{ messageIndex: 5, content: "<time>第1日 | 无DOM</time>" }]),
    ).toBe(0);
  });

  it("unmounts slots when tags are removed, messages disappear, or dispose is called", () => {
    const { mesEl: mes0 } = createMesNode(0);
    const { mesEl: mes1 } = createMesNode(1);
    chatContainer.appendChild(mes0);
    chatContainer.appendChild(mes1);

    const renderer = createStNativeFloorRenderer();
    expect(
      renderer.syncFloors([
        { messageIndex: 0, content: "<time>第1日 | A</time>" },
        { messageIndex: 1, content: "<time>第1日 | B</time>" },
      ]),
    ).toBe(2);
    expect(rootRecords).toHaveLength(2);

    // Floor 0 loses structured tags; floor 1 stays
    expect(
      renderer.syncFloors([
        { messageIndex: 0, content: "普通纯文本回复" },
        { messageIndex: 1, content: "<time>第1日 | B</time>" },
      ]),
    ).toBe(1);
    expect(rootRecords[0]?.unmountCount).toBe(1);
    expect(mes0.querySelector('[data-mvu-floor-card-host="0"]')).toBeNull();
    expect(mes1.querySelector('[data-mvu-floor-card-host="1"]')).not.toBeNull();

    // Floor 1 disappears from messages list -> swept by activeIndices cleanup
    expect(renderer.syncFloors([])).toBe(0);
    expect(rootRecords[1]?.unmountCount).toBe(1);
    expect(mes1.querySelector('[data-mvu-floor-card-host="1"]')).toBeNull();

    // Re-mount floor 0 and verify dispose() cleans up and is idempotent
    expect(renderer.syncFloors([{ messageIndex: 0, content: "<time>第2日 | C</time>" }])).toBe(1);
    expect(rootRecords).toHaveLength(3);
    renderer.dispose();
    expect(rootRecords[2]?.unmountCount).toBe(1);
    expect(mes0.querySelector('[data-mvu-floor-card-host="0"]')).toBeNull();

    // Second dispose is a safe no-op
    renderer.dispose();
    expect(rootRecords[2]?.unmountCount).toBe(1);
  });
});
