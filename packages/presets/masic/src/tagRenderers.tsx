import {
  CharacterTagCard,
  DirectorNotesCard,
  FightTagCard,
  TimeTagCard,
  parseCharacterTag,
  parseDirectorNotesTag,
  parseFightTag,
  parseTimeTag,
} from "@mvu/ui";
import type { ParsedCharacterData, RollOutcome, StructuredTagRenderer } from "@mvu/ui";

export interface CreateMasicDefaultTagRenderersOptions {
  readonly onSaveCharacter?: (raw: string, parsed: ParsedCharacterData) => void;
}

/**
 * Masic D20 roll outcome classifier hook (`自然20`/`d20(20)` crit, `自然1`/`d20(1)` fumble).
 */
export function classifyMasicD20RollOutcome(text: string, rollStr: string): RollOutcome | null {
  const combined = `${text} ${rollStr}`;
  if (/自然20|d20\(20\)/i.test(combined)) return "crit";
  if (/自然1|d20\(1\)/i.test(combined)) return "fumble";
  return null;
}

/**
 * Returns the default Masic structured tag renderers (`fight`, `character`,
 * `time`, `director_notes`) as pluggable `StructuredTagRenderer[]` entries so
 * hosts/presets can compose, override, or omit them cleanly.
 */
export function createMasicDefaultTagRenderers(
  options: CreateMasicDefaultTagRenderersOptions = {},
): readonly StructuredTagRenderer[] {
  return [
    {
      id: "masic:fight",
      tagName: "fight",
      title: "战斗 / 检定 / 结算",
      render: (raw) => (
        <FightTagCard
          data={parseFightTag(raw, { customClassifier: classifyMasicD20RollOutcome })}
        />
      ),
    },
    {
      id: "masic:character",
      tagName: "character",
      title: "角色档案",
      render: (raw) => (
        <CharacterTagCard
          data={parseCharacterTag(raw)}
          raw={raw}
          {...(options.onSaveCharacter ? { onSaveCharacter: options.onSaveCharacter } : {})}
        />
      ),
    },
    {
      id: "masic:time",
      tagName: "time",
      title: "时间 / 地点",
      render: (raw) => <TimeTagCard data={parseTimeTag(raw)} />,
    },
    {
      id: "masic:director_notes",
      tagName: "director_notes",
      title: "导演笔记",
      render: (raw) => <DirectorNotesCard data={parseDirectorNotesTag(raw)} />,
    },
  ];
}
