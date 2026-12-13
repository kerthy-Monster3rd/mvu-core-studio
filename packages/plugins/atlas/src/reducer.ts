import type {
  ActionFactInput,
  DomainEvent,
  DomainEventInput,
  PluginExecutionContext,
  PluginMutationOutput
} from "@mvu/protocol";
import type {
  AtlasCharacterDelta,
  AtlasDangerLevel,
  AtlasDelta,
  AtlasEdge,
  AtlasLoreDelta,
  AtlasNode,
  AtlasPluginState,
  ChronicleEntry,
  RosterCharacter
} from "./schema.js";
import {
  isAtlasBiome,
  isAtlasDangerLevel,
  MAX_ATLAS_EDGES,
  MAX_ATLAS_NODES,
  MAX_CHRONICLE_PER_CHAR,
  MAX_PENDING_LORE_KEYS,
  MAX_ROSTER_CHARS
} from "./schema.js";
import {
  cleanCharKeywords,
  findFreeCoord,
  findRosterCharKey,
  inferBiome,
  mergeChronicleEntries,
  parseCharacterCardText,
  parseKeyMeta
} from "./topology.js";

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isIgnoredLocation(loc: string): boolean {
  const trimmed = loc.trim();
  return trimmed.length === 0 || trimmed === "无" || trimmed === "未知";
}

function hasEdge(edges: readonly AtlasEdge[], a: string, b: string): boolean {
  return edges.some(
    e => (e.from === a && e.to === b) || (e.from === b && e.to === a)
  );
}

function pickFallbackLocation(nodes: Readonly<Record<string, AtlasNode>>): string {
  const list = Object.values(nodes);
  if (list.length === 0) return "";
  list.sort((a, b) => {
    if (b.visitCount !== a.visitCount) return b.visitCount - a.visitCount;
    return a.name < b.name ? -1 : a.name > b.name ? 1 : 0;
  });
  return list[0]?.name ?? "";
}

function upsertLocation(
  state: AtlasPluginState,
  rawLocation: string,
  options: {
    readonly summary?: string;
    readonly time?: string;
    readonly inCombat?: boolean;
    readonly danger?: AtlasDangerLevel;
    readonly connectedFrom?: string;
  }
): { readonly state: AtlasPluginState; readonly locationChanged: boolean } {
  const loc = rawLocation.trim();
  if (isIgnoredLocation(loc)) {
    return { state, locationChanged: false };
  }

  const time = options.time?.trim() || "未知";
  const summary = options.summary?.trim() ?? "";
  const isDanger = options.inCombat === true || options.danger === "danger";

  const nodes: Record<string, AtlasNode> = { ...state.nodes };
  let edges: AtlasEdge[] = [...state.edges];

  const prevAnchorName =
    options.connectedFrom && nodes[options.connectedFrom.trim()]
      ? options.connectedFrom.trim()
      : state.currentLocation && nodes[state.currentLocation]
        ? state.currentLocation
        : null;

  const existing = nodes[loc];
  if (!existing) {
    if (Object.keys(nodes).length >= MAX_ATLAS_NODES) {
      return { state, locationChanged: false };
    }
    const anchorNode = prevAnchorName ? nodes[prevAnchorName] ?? null : null;
    const coord = findFreeCoord(anchorNode, loc, nodes);
    nodes[loc] = {
      name: loc,
      x: coord.x,
      y: coord.y,
      biome: inferBiome(loc),
      danger: isDanger ? "danger" : "normal",
      summary,
      firstTime: time,
      lastTime: time,
      visitCount: 1,
      locked: false
    };
  } else {
    nodes[loc] = {
      ...existing,
      danger: isDanger ? "danger" : options.danger ?? existing.danger,
      summary: summary.length > 0 ? summary : existing.summary,
      lastTime: time !== "未知" ? time : existing.lastTime,
      visitCount: existing.visitCount + 1
    };
  }

  if (
    prevAnchorName &&
    prevAnchorName !== loc &&
    nodes[prevAnchorName] &&
    edges.length < MAX_ATLAS_EDGES &&
    !hasEdge(edges, prevAnchorName, loc)
  ) {
    edges = [...edges, { from: prevAnchorName, to: loc }];
  }

  const locationChanged = state.currentLocation !== loc;
  return {
    state: {
      ...state,
      currentLocation: loc,
      nodes,
      edges
    },
    locationChanged
  };
}

function upsertCharacter(
  state: AtlasPluginState,
  input: AtlasCharacterDelta
): { readonly state: AtlasPluginState; readonly charName: string | null } {
  const parsedFromCard =
    typeof input.rawCard === "string" && input.rawCard.trim().length > 0
      ? parseCharacterCardText(input.rawCard, input.name ?? "")
      : null;

  const rawName = (input.name ?? parsedFromCard?.name ?? "").trim();
  if (!rawName) {
    return { state, charName: null };
  }

  const coreName = parseKeyMeta(rawName).core || rawName;
  const existingKey = findRosterCharKey(state.roster, rawName, false);
  const targetKey = existingKey ?? coreName;
  const prev = state.roster[targetKey];

  if (!prev && Object.keys(state.roster).length >= MAX_ROSTER_CHARS) {
    return { state, charName: null };
  }

  const keywords = cleanCharKeywords(
    input.keywords ?? parsedFromCard?.keywords ?? prev?.keywords ?? [],
    targetKey
  );
  const dossier = (
    input.dossier ??
    parsedFromCard?.dossier ??
    prev?.dossier ??
    ""
  ).trim();
  const locked =
    typeof input.locked === "boolean" ? input.locked : (prev?.locked ?? false);

  // Absorb matching pendingLore entries (exact core or unique substring match)
  const nextPending: Record<string, readonly ChronicleEntry[]> = {
    ...state.pendingLore
  };
  let absorbedLore: readonly ChronicleEntry[] = [];
  const otherCores = Object.keys(state.roster)
    .filter(k => k !== targetKey)
    .map(k => parseKeyMeta(k).core);

  for (const pk of Object.keys(nextPending)) {
    const isExact = pk === coreName || pk === targetKey;
    const isUniqueSub =
      !isExact &&
      coreName.length >= 2 &&
      pk.length >= 2 &&
      (coreName.includes(pk) || pk.includes(coreName)) &&
      !otherCores.some(
        oc => oc.length > 0 && (oc === pk || oc.includes(pk) || pk.includes(oc))
      );
    if (isExact || isUniqueSub) {
      absorbedLore = mergeChronicleEntries(
        absorbedLore,
        nextPending[pk],
        MAX_CHRONICLE_PER_CHAR
      );
      delete nextPending[pk];
    }
  }

  const nextChronicle = mergeChronicleEntries(
    prev?.chronicle,
    absorbedLore,
    MAX_CHRONICLE_PER_CHAR
  );

  const nextRoster: Record<string, RosterCharacter> = {
    ...state.roster,
    [targetKey]: {
      name: targetKey,
      keywords,
      dossier,
      chronicle: nextChronicle,
      locked
    }
  };

  return {
    state: {
      ...state,
      roster: nextRoster,
      pendingLore: nextPending
    },
    charName: targetKey
  };
}

function appendLoreEntry(
  state: AtlasPluginState,
  input: AtlasLoreDelta
): AtlasPluginState {
  const cleanText = input.text.trim();
  const reqCore = parseKeyMeta(input.name).core;
  if (!reqCore || !cleanText) {
    return state;
  }
  const timeStr = input.time?.trim() || "近期";
  const matchedKey = findRosterCharKey(state.roster, input.name, true);
  if (matchedKey) {
    const cur = state.roster[matchedKey];
    if (!cur) return state;
    const nextChronicle = mergeChronicleEntries(
      cur.chronicle,
      [{ time: timeStr, text: cleanText }],
      MAX_CHRONICLE_PER_CHAR
    );
    return {
      ...state,
      roster: {
        ...state.roster,
        [matchedKey]: {
          ...cur,
          chronicle: nextChronicle
        }
      }
    };
  }

  const nextPending: Record<string, readonly ChronicleEntry[]> = {
    ...state.pendingLore
  };
  if (
    !Object.prototype.hasOwnProperty.call(nextPending, reqCore) &&
    Object.keys(nextPending).length >= MAX_PENDING_LORE_KEYS
  ) {
    return state;
  }
  nextPending[reqCore] = mergeChronicleEntries(
    nextPending[reqCore],
    [{ time: timeStr, text: cleanText }],
    MAX_CHRONICLE_PER_CHAR
  );
  return {
    ...state,
    pendingLore: nextPending
  };
}

export function createInitialAtlasState(): AtlasPluginState {
  return {
    currentLocation: "",
    nodes: {},
    edges: [],
    roster: {},
    pendingLore: {}
  };
}

export function migrateAtlasState(oldState: unknown): AtlasPluginState {
  if (!isPlainRecord(oldState)) {
    return createInitialAtlasState();
  }
  const nodes: Record<string, AtlasNode> = {};
  if (isPlainRecord(oldState.nodes)) {
    for (const [k, v] of Object.entries(oldState.nodes).slice(0, MAX_ATLAS_NODES)) {
      if (!isPlainRecord(v)) continue;
      const name = typeof v.name === "string" && v.name.trim() ? v.name.trim() : k.trim();
      if (!name) continue;
      const x = typeof v.x === "number" && Number.isFinite(v.x) ? Math.round(v.x) : 0;
      const y = typeof v.y === "number" && Number.isFinite(v.y) ? Math.round(v.y) : 0;
      nodes[name] = {
        name,
        x,
        y,
        biome: isAtlasBiome(v.biome) ? v.biome : inferBiome(name),
        danger: isAtlasDangerLevel(v.danger) ? v.danger : "normal",
        summary: typeof v.summary === "string" ? v.summary : "",
        firstTime: typeof v.firstTime === "string" ? v.firstTime : "未知",
        lastTime: typeof v.lastTime === "string" ? v.lastTime : "未知",
        visitCount:
          typeof v.visitCount === "number" && Number.isFinite(v.visitCount) && v.visitCount >= 1
            ? Math.floor(v.visitCount)
            : 1,
        locked: typeof v.locked === "boolean" ? v.locked : false
      };
    }
  }

  const edges: AtlasEdge[] = [];
  if (Array.isArray(oldState.edges)) {
    for (const e of oldState.edges) {
      if (edges.length >= MAX_ATLAS_EDGES) break;
      if (!isPlainRecord(e)) continue;
      const from = typeof e.from === "string" ? e.from.trim() : "";
      const to = typeof e.to === "string" ? e.to.trim() : "";
      if (!from || !to || from === to || !nodes[from] || !nodes[to]) continue;
      if (!hasEdge(edges, from, to)) {
        edges.push({ from, to });
      }
    }
  }

  const roster: Record<string, RosterCharacter> = {};
  if (isPlainRecord(oldState.roster)) {
    for (const [k, v] of Object.entries(oldState.roster).slice(0, MAX_ROSTER_CHARS)) {
      if (!isPlainRecord(v)) continue;
      const name = typeof v.name === "string" && v.name.trim() ? v.name.trim() : k.trim();
      if (!name) continue;
      const rawKw = Array.isArray(v.keywords)
        ? v.keywords.filter((x): x is string => typeof x === "string")
        : [];
      const rawChron = Array.isArray(v.chronicle)
        ? v.chronicle
            .filter(isPlainRecord)
            .map(ev => ({
              time: typeof ev.time === "string" ? ev.time : "近期",
              text: typeof ev.text === "string" ? ev.text : ""
            }))
            .filter(ev => ev.text.trim().length > 0)
        : [];
      roster[name] = {
        name,
        keywords: cleanCharKeywords(rawKw, name),
        dossier: typeof v.dossier === "string" ? v.dossier : "",
        chronicle: mergeChronicleEntries([], rawChron, MAX_CHRONICLE_PER_CHAR),
        locked: typeof v.locked === "boolean" ? v.locked : false
      };
    }
  }

  const pendingLore: Record<string, readonly ChronicleEntry[]> = {};
  if (isPlainRecord(oldState.pendingLore)) {
    for (const [k, list] of Object.entries(oldState.pendingLore).slice(
      0,
      MAX_PENDING_LORE_KEYS
    )) {
      if (!Array.isArray(list)) continue;
      const entries = list
        .filter(isPlainRecord)
        .map(ev => ({
          time: typeof ev.time === "string" ? ev.time : "近期",
          text: typeof ev.text === "string" ? ev.text : ""
        }))
        .filter(ev => ev.text.trim().length > 0);
      if (entries.length > 0) {
        pendingLore[k] = mergeChronicleEntries([], entries, MAX_CHRONICLE_PER_CHAR);
      }
    }
  }

  const rawCur =
    typeof oldState.currentLocation === "string" ? oldState.currentLocation.trim() : "";
  const currentLocation = rawCur && nodes[rawCur] ? rawCur : pickFallbackLocation(nodes);

  return {
    currentLocation,
    nodes,
    edges,
    roster,
    pendingLore
  };
}

export function reduceAtlasState(
  prev: AtlasPluginState,
  delta: AtlasDelta
): AtlasPluginState {
  let state = prev;

  if (typeof delta.location === "string" && !isIgnoredLocation(delta.location)) {
    state = upsertLocation(state, delta.location, {
      ...(delta.locationSummary !== undefined ? { summary: delta.locationSummary } : {}),
      ...(delta.time !== undefined ? { time: delta.time } : {}),
      ...(delta.inCombat !== undefined ? { inCombat: delta.inCombat } : {}),
      ...(delta.danger !== undefined ? { danger: delta.danger } : {}),
      ...(delta.connectedFrom !== undefined ? { connectedFrom: delta.connectedFrom } : {})
    }).state;
  } else if (
    (delta.inCombat === true || delta.danger === "danger") &&
    state.currentLocation &&
    state.nodes[state.currentLocation]
  ) {
    const cur = state.nodes[state.currentLocation];
    if (cur && cur.danger !== "danger") {
      state = {
        ...state,
        nodes: {
          ...state.nodes,
          [cur.name]: { ...cur, danger: "danger" }
        }
      };
    }
  }

  if (delta.characters) {
    for (const ch of delta.characters) {
      state = upsertCharacter(state, ch).state;
    }
  }

  if (delta.loreEvents) {
    for (const ev of delta.loreEvents) {
      state = appendLoreEntry(state, ev);
    }
  }

  return state;
}

export function reduceAtlasStateV2(
  prev: AtlasPluginState,
  delta: AtlasDelta,
  _ctx: PluginExecutionContext
): PluginMutationOutput<AtlasPluginState> {
  const nextState = reduceAtlasState(prev, delta);
  const events: DomainEventInput[] = [];
  if (
    nextState.currentLocation &&
    nextState.currentLocation !== prev.currentLocation
  ) {
    events.push({
      type: "atlas.location.changed",
      payload: {
        from: prev.currentLocation,
        to: nextState.currentLocation
      }
    });
  }
  return {
    nextState,
    ...(events.length > 0 ? { events } : {})
  };
}

export function handleAtlasAction(
  prev: AtlasPluginState,
  actionType: string,
  params: Readonly<Record<string, unknown>>,
  _ctx: PluginExecutionContext
): PluginMutationOutput<AtlasPluginState> {
  switch (actionType) {
    case "travel_to":
    case "select_location": {
      const locName =
        typeof params.location === "string" ? params.location.trim() : "";
      if (isIgnoredLocation(locName)) {
        return { rejected: true, reason: "地点名称不能为空或无效。" };
      }
      const summary =
        typeof params.summary === "string" ? params.summary : undefined;
      const time = typeof params.time === "string" ? params.time : undefined;
      const danger = isAtlasDangerLevel(params.danger) ? params.danger : undefined;
      const connectedFrom =
        typeof params.connectedFrom === "string" ? params.connectedFrom : undefined;

      const { state: nextState, locationChanged } = upsertLocation(prev, locName, {
        ...(summary !== undefined ? { summary } : {}),
        ...(time !== undefined ? { time } : {}),
        ...(danger !== undefined ? { danger } : {}),
        ...(connectedFrom !== undefined ? { connectedFrom } : {})
      });
      const facts: ActionFactInput[] = [
        {
          summary: `移动到地点「${locName}」`,
          tags: ["atlas", "travel"],
          payload: { location: locName }
        }
      ];
      const events: DomainEventInput[] = locationChanged
        ? [
            {
              type: "atlas.location.changed",
              payload: { from: prev.currentLocation, to: locName }
            }
          ]
        : [];
      return {
        nextState,
        actionFacts: facts,
        ...(events.length > 0 ? { events } : {})
      };
    }

    case "remove_location": {
      const locName =
        typeof params.location === "string" ? params.location.trim() : "";
      const target = prev.nodes[locName];
      if (!target) {
        return { rejected: true, reason: `地标「${locName}」不存在。` };
      }
      if (target.locked) {
        return { rejected: true, reason: `地标「${locName}」已锁定，请先解锁再移除。` };
      }
      const nextNodes: Record<string, AtlasNode> = { ...prev.nodes };
      delete nextNodes[locName];
      const nextEdges = prev.edges.filter(
        e => e.from !== locName && e.to !== locName
      );
      const nextCurrent =
        prev.currentLocation === locName
          ? pickFallbackLocation(nextNodes)
          : prev.currentLocation;
      return {
        nextState: {
          ...prev,
          currentLocation: nextCurrent,
          nodes: nextNodes,
          edges: nextEdges
        },
        actionFacts: [
          {
            summary: `移除地标「${locName}」`,
            tags: ["atlas", "remove_location"],
            payload: { location: locName }
          }
        ]
      };
    }

    case "toggle_location_lock": {
      const locName =
        typeof params.location === "string" ? params.location.trim() : "";
      const target = prev.nodes[locName];
      if (!target) {
        return { rejected: true, reason: `地标「${locName}」不存在。` };
      }
      const nextLocked = !target.locked;
      return {
        nextState: {
          ...prev,
          nodes: {
            ...prev.nodes,
            [locName]: { ...target, locked: nextLocked }
          }
        },
        actionFacts: [
          {
            summary: `${nextLocked ? "锁定" : "解锁"}地标「${locName}」`,
            tags: ["atlas", "lock"],
            payload: { location: locName, locked: nextLocked }
          }
        ]
      };
    }

    case "upsert_character": {
      const rawCard =
        typeof params.rawCard === "string" ? params.rawCard : undefined;
      const name = typeof params.name === "string" ? params.name : undefined;
      const dossier =
        typeof params.dossier === "string" ? params.dossier : undefined;
      const locked =
        typeof params.locked === "boolean" ? params.locked : undefined;
      const keywords = Array.isArray(params.keywords)
        ? params.keywords.filter((x): x is string => typeof x === "string")
        : typeof params.keywords === "string"
          ? params.keywords
          : undefined;
      const { state: nextState, charName } = upsertCharacter(prev, {
        ...(rawCard !== undefined ? { rawCard } : {}),
        ...(name !== undefined ? { name } : {}),
        ...(dossier !== undefined ? { dossier } : {}),
        ...(locked !== undefined ? { locked } : {}),
        ...(keywords !== undefined ? { keywords } : {})
      });
      if (!charName) {
        return { rejected: true, reason: "角色建档缺少有效名称或超出角色志上限。" };
      }
      return {
        nextState,
        actionFacts: [
          {
            summary: `收录角色「${charName}」`,
            tags: ["atlas", "roster"],
            payload: { name: charName }
          }
        ]
      };
    }

    case "append_lore": {
      const name = typeof params.name === "string" ? params.name.trim() : "";
      const text = typeof params.text === "string" ? params.text.trim() : "";
      const time = typeof params.time === "string" ? params.time.trim() : undefined;
      if (!name || !text) {
        return { rejected: true, reason: "追加角色经历需要有效的角色名与内容。" };
      }
      const nextState = appendLoreEntry(prev, {
        name,
        text,
        ...(time !== undefined ? { time } : {})
      });
      return {
        nextState,
        actionFacts: [
          {
            summary: `记录「${name}」经历：${text.slice(0, 48)}`,
            tags: ["atlas", "lore"],
            payload: { name }
          }
        ]
      };
    }

    case "toggle_character_lock": {
      const name = typeof params.name === "string" ? params.name.trim() : "";
      const key = findRosterCharKey(prev.roster, name, false);
      if (!key || !prev.roster[key]) {
        return { rejected: true, reason: `角色「${name}」不在角色志中。` };
      }
      const cur = prev.roster[key];
      const nextLocked = !cur.locked;
      return {
        nextState: {
          ...prev,
          roster: {
            ...prev.roster,
            [key]: { ...cur, locked: nextLocked }
          }
        },
        actionFacts: [
          {
            summary: `${nextLocked ? "永久保留" : "取消保留"}角色「${key}」`,
            tags: ["atlas", "roster_lock"],
            payload: { name: key, locked: nextLocked }
          }
        ]
      };
    }

    case "remove_character": {
      const name = typeof params.name === "string" ? params.name.trim() : "";
      const key = findRosterCharKey(prev.roster, name, false);
      if (!key || !prev.roster[key]) {
        return { rejected: true, reason: `角色「${name}」不在角色志中。` };
      }
      if (prev.roster[key].locked) {
        return { rejected: true, reason: `角色「${key}」已设为永久保留，请先取消保留。` };
      }
      const nextRoster: Record<string, RosterCharacter> = { ...prev.roster };
      delete nextRoster[key];
      return {
        nextState: {
          ...prev,
          roster: nextRoster
        },
        actionFacts: [
          {
            summary: `移除角色「${key}」`,
            tags: ["atlas", "remove_character"],
            payload: { name: key }
          }
        ]
      };
    }

    default:
      return { rejected: true, reason: `未知的 atlas 动作类型: ${actionType}` };
  }
}

export function handleAtlasEvent(
  prev: AtlasPluginState,
  event: DomainEvent,
  _ctx: PluginExecutionContext
): PluginMutationOutput<AtlasPluginState> {
  if (
    event.type === "mvu.location.changed" ||
    event.type === "atlas.record_location"
  ) {
    const loc =
      typeof event.payload.location === "string"
        ? event.payload.location
        : typeof event.payload.to === "string"
          ? event.payload.to
          : "";
    if (isIgnoredLocation(loc)) {
      return { nextState: prev };
    }
    const summary =
      typeof event.payload.summary === "string" ? event.payload.summary : undefined;
    const time =
      typeof event.payload.time === "string" ? event.payload.time : undefined;
    const inCombat = event.payload.inCombat === true;
    const { state } = upsertLocation(prev, loc, {
      ...(summary !== undefined ? { summary } : {}),
      ...(time !== undefined ? { time } : {}),
      ...(inCombat ? { inCombat: true } : {})
    });
    return { nextState: state };
  }

  if (
    event.type === "combat.started" ||
    event.type === "combat.closed" ||
    event.type === "damage_taken"
  ) {
    const cur = prev.currentLocation ? prev.nodes[prev.currentLocation] : undefined;
    if (!cur || cur.danger === "danger") {
      return { nextState: prev };
    }
    return {
      nextState: {
        ...prev,
        nodes: {
          ...prev.nodes,
          [cur.name]: { ...cur, danger: "danger" }
        }
      }
    };
  }

  if (event.type === "mvu.lore.emitted" || event.type === "atlas.append_lore") {
    const name = typeof event.payload.name === "string" ? event.payload.name : "";
    const text = typeof event.payload.text === "string" ? event.payload.text : "";
    const time = typeof event.payload.time === "string" ? event.payload.time : undefined;
    if (!name.trim() || !text.trim()) {
      return { nextState: prev };
    }
    return {
      nextState: appendLoreEntry(prev, {
        name,
        text,
        ...(time !== undefined ? { time } : {})
      })
    };
  }

  return { nextState: prev };
}
