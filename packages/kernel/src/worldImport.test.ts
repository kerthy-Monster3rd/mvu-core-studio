import { describe, expect, it } from "vitest";
import { buildIsolatedWorldDomain } from "./worldImport.js";

describe("@mvu/kernel buildIsolatedWorldDomain (host-agnostic)", () => {
  it("builds a frozen Layer 1 WorldDomainSnapshot from pure protocol data", () => {
    const domain = buildIsolatedWorldDomain({
      card: {
        characterId: "char_hero",
        name: "Aria",
        description: "Explorer",
        personality: "",
        scenario: "Mist Harbor",
        firstMessage: "",
        spec: "chara_card_v2",
        tags: ["rpg"],
        embeddedLoreEntries: [
          {
            uid: "1",
            comment: "Harbor",
            keys: ["harbor"],
            content: "Foggy dock",
            order: 10,
            enabled: true,
            constant: false,
          },
        ],
      },
    });
    expect(Object.isFrozen(domain)).toBe(true);
    expect(domain.characterId).toBe("char_hero");
    expect(domain.loreEntries).toEqual(["[harbor] Harbor: Foggy dock"]);
  });
});
