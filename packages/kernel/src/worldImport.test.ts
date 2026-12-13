import { describe, it, expect } from "vitest";
import {
  buildIsolatedWorldDomain,
  importCharacterCardJson,
  importWorldbookJson
} from "./index.js";

describe("@mvu/kernel worldImport (M4)", () => {
  it("imports SillyTavern Character Card V3/V2/V1 pure data including embedded character_book", () => {
    const v3Json = JSON.stringify({
      spec: "chara_card_v3",
      data: {
        name: "Aria Vance",
        description: "A seasoned caravan scout.",
        personality: "Calm and analytical",
        scenario: "Crossing the Ash Wastes",
        first_mes: "Keep your lantern low.",
        tags: ["rpg", "scout"],
        character_book: {
          entries: [
            {
              uid: 1,
              keys: ["Ash Wastes"],
              comment: "Wastes Lore",
              content: "Toxic ash storms roll in at dusk.",
              enabled: true,
              order: 10
            },
            {
              uid: 2,
              keys: ["Disabled"],
              comment: "Hidden",
              content: "Should be skipped in WorldDomain.",
              enabled: false,
              order: 5
            }
          ]
        }
      }
    });

    const cardRes = importCharacterCardJson(v3Json);
    expect(cardRes.ok).toBe(true);
    if (!cardRes.ok) return;

    expect(cardRes.data.spec).toBe("chara_card_v3");
    expect(cardRes.data.name).toBe("Aria Vance");
    expect(cardRes.data.embeddedLoreEntries).toHaveLength(2);
    expect(Object.isFrozen(cardRes.data)).toBe(true);

    const legacyRes = importCharacterCardJson({ name: "Old Hero", description: "Legacy V1" });
    expect(legacyRes.ok).toBe(true);
    if (legacyRes.ok) {
      expect(legacyRes.data.spec).toBe("legacy_v1");
    }

    expect(importCharacterCardJson("{bad json").ok).toBe(false);
    expect(importCharacterCardJson({ description: "no name" }).ok).toBe(false);
  });

  it("imports SillyTavern keyed-object Worldbook JSON and builds deeply frozen isolated Layer 1 WorldDomainSnapshot", () => {
    const wbRes = importWorldbookJson({
      name: "Iron Realm Lore",
      entries: {
        "0": {
          uid: 100,
          key: ["guild", "iron"],
          comment: "Iron Guild",
          content: "Controls all caravan tolls.",
          disable: false,
          constant: true,
          order: 2
        },
        "1": {
          uid: 101,
          key: ["disabled"],
          comment: "Disabled Entry",
          content: "Not active.",
          disable: true,
          order: 1
        }
      }
    });

    expect(wbRes.ok).toBe(true);
    if (!wbRes.ok) return;
    expect(wbRes.data.entries).toHaveLength(2);

    const cardRes = importCharacterCardJson({
      spec: "chara_card_v2",
      data: {
        name: "Aria",
        scenario: "Iron Gate",
        character_book: {
          entries: [
            {
              uid: "card-lore-1",
              keys: ["gate"],
              comment: "Gate Pass",
              content: "Requires 10 gold.",
              enabled: true,
              order: 1
            }
          ]
        }
      }
    });
    expect(cardRes.ok).toBe(true);
    if (!cardRes.ok) return;

    const world = buildIsolatedWorldDomain({
      card: cardRes.data,
      worldbook: wbRes.data
    });

    expect(world.loreEntries).toHaveLength(2);
    expect(world.loreEntries[0]).toContain("Gate Pass");
    expect(world.loreEntries[1]).toContain("Iron Guild");
    expect(Object.isFrozen(world)).toBe(true);
    expect(Object.isFrozen(world.loreEntries)).toBe(true);
    expect(Object.isFrozen(world.metadata)).toBe(true);

    // Layer 1 immutability enforcement
    expect(() => {
      (world.loreEntries as string[]).push("tampered");
    }).toThrow();
  });
});
