export type MvuUiThemeId = "default" | "hd2d" | "cyber" | "parchment";

export interface MvuUiThemeSpec {
  readonly id: MvuUiThemeId;
  readonly name: string;
  readonly description: string;
  readonly palette: {
    readonly bg: string;
    readonly surface: string;
    readonly card: string;
    readonly accent: string;
    readonly gold: string;
    readonly cyan: string;
    readonly crimson: string;
    readonly text: string;
  };
}

/**
 * Built-in UI themes:
 * - "default": V1 neutral slate shell theme
 * - "hd2d": Migrated from MVU-Project-Masic render (HD-2D Emerald Gold)
 * - "cyber": Migrated from MVU-Project-Masic render (Night Neon)
 * - "parchment": Migrated from MVU-Project-Masic render (Parchment Dark Gold)
 */
export const MVU_UI_THEMES: Readonly<Record<MvuUiThemeId, MvuUiThemeSpec>> = {
  default: {
    id: "default",
    name: "默认深灰",
    description: "中性深色工作台配色",
    palette: {
      bg: "#12141c",
      surface: "#1b1f2b",
      card: "#242a3a",
      accent: "#5b8cff",
      gold: "#f0b90b",
      cyan: "#38bdf8",
      crimson: "#f6465d",
      text: "#eef1f7",
    },
  },
  hd2d: {
    id: "hd2d",
    name: "HD-2D 翡翠金",
    description: "经典翡翠暗底配琥珀金边",
    palette: {
      bg: "#050d08",
      surface: "#08150d",
      card: "#0c1d13",
      accent: "#00ff66",
      gold: "#ffcc00",
      cyan: "#38f2ff",
      crimson: "#ff2e55",
      text: "#f4fce8",
    },
  },
  cyber: {
    id: "cyber",
    name: "暗夜霓虹",
    description: "深蓝赛博底色配青粉霓虹",
    palette: {
      bg: "#050814",
      surface: "#0a1024",
      card: "#0f1833",
      accent: "#38f2ff",
      gold: "#f472b6",
      cyan: "#60a5fa",
      crimson: "#fb7185",
      text: "#eef6ff",
    },
  },
  parchment: {
    id: "parchment",
    name: "羊皮纸暗金",
    description: "典籍暗褐底色配古金强调",
    palette: {
      bg: "#14100b",
      surface: "#1c160f",
      card: "#241c13",
      accent: "#d97706",
      gold: "#eab308",
      cyan: "#38bdf8",
      crimson: "#ef4444",
      text: "#f5efe6",
    },
  },
};

export const MVU_UI_THEME_LIST: readonly MvuUiThemeSpec[] = [
  MVU_UI_THEMES.default,
  MVU_UI_THEMES.hd2d,
  MVU_UI_THEMES.cyber,
  MVU_UI_THEMES.parchment,
];

export function resolveUiThemeId(raw: string | undefined | null): MvuUiThemeId {
  if (raw === "hd2d" || raw === "cyber" || raw === "parchment" || raw === "default") {
    return raw;
  }
  return "default";
}
