import { describe, it, expect } from "vitest";
import { createMockHostAdapter } from "./index.js";

describe("@mvu/host-mock", () => {
  it("sets and clears prompt context cleanly on dispose", async () => {
    const host = createMockHostAdapter();
    host.setPromptContext("mvu_core_studio", "HP 100/100");
    expect(host.getSnapshot().promptContexts.get("mvu_core_studio")).toBe("HP 100/100");

    host.setPromptContext("mvu_core_studio", "");
    expect(host.getSnapshot().promptContexts.has("mvu_core_studio")).toBe(false);

    await host.saveChat();
    expect(host.getSnapshot().saveCount).toBe(1);

    host.dispose();
  });
});
