import type { AbortSignalLike, SubApiRequest, SubApiResponse } from "@mvu/protocol";
import { isPlainObject } from "@mvu/kernel";

export type StandaloneLlmMode = "offline_mock" | "openai_compatible";

export interface OpenAiChatMessage {
  readonly role: "system" | "user" | "assistant";
  readonly content: string;
}

export interface OpenAiEndpointConfig {
  readonly baseUrl: string;
  readonly model: string;
  /** Strictly memory-only session key; never persisted to any browser storage or save file. */
  readonly sessionApiKey?: string;
  readonly temperature?: number;
  readonly maxTokens?: number;
}

export interface StandaloneLlmPublicConfig {
  readonly mode: StandaloneLlmMode;
  readonly primaryBaseUrl: string;
  readonly primaryModel: string;
  readonly hasPrimaryKey: boolean;
  readonly useSeparateSubApi: boolean;
  readonly subApiBaseUrl: string;
  readonly subApiModel: string;
  readonly hasSubApiKey: boolean;
}

export interface StandaloneLlmSessionUpdate {
  readonly mode?: StandaloneLlmMode;
  readonly primaryBaseUrl?: string;
  readonly primaryModel?: string;
  readonly primarySessionApiKey?: string;
  readonly useSeparateSubApi?: boolean;
  readonly subApiBaseUrl?: string;
  readonly subApiModel?: string;
  readonly subApiSessionApiKey?: string;
}

export interface PrimaryLlmRequest {
  readonly systemPrompt: string;
  readonly messages: readonly OpenAiChatMessage[];
  readonly signal?: AbortSignalLike;
}

export interface PrimaryLlmResponse {
  readonly content: string;
  readonly model: string;
}

export type FetchLike = (
  input: string,
  init?: RequestInit,
) => Promise<{
  readonly ok: boolean;
  readonly status: number;
  readonly statusText: string;
  text(): Promise<string>;
}>;

export type ValidateLlmUrlResult =
  | { readonly ok: true; readonly normalizedUrl: string }
  | { readonly ok: false; readonly reason: string };

/**
 * Validates an OpenAI-compatible API base URL using single-argument `new URL(raw)`.
 * Strictly permits `http:` and `https:` protocols only (GEMINI.md §4.3).
 */
export function validateLlmEndpointUrl(rawUrl: string): ValidateLlmUrlResult {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { ok: false, reason: "Endpoint URL is empty" };
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, reason: `Malformed URL: ${trimmed}` };
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { ok: false, reason: `Unsupported protocol: ${parsed.protocol}` };
  }
  const normalized = parsed.href.replace(/\/+$/, "");
  return { ok: true, normalizedUrl: normalized };
}

function buildChatCompletionsUrl(baseUrl: string): string {
  const validated = validateLlmEndpointUrl(baseUrl);
  if (!validated.ok) {
    throw new Error(`Invalid LLM endpoint URL: ${validated.reason}`);
  }
  if (validated.normalizedUrl.endsWith("/chat/completions")) {
    return validated.normalizedUrl;
  }
  return `${validated.normalizedUrl}/chat/completions`;
}

function extractChatCompletionContent(rawJson: string): { content: string; model: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    throw new Error(
      `OpenAI-compatible endpoint returned non-JSON payload: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
  if (!isPlainObject(parsed)) {
    throw new Error("OpenAI-compatible response must be a JSON object");
  }
  const model = typeof parsed.model === "string" ? parsed.model : "";
  if (Array.isArray(parsed.choices) && parsed.choices.length > 0) {
    const first = parsed.choices[0];
    if (isPlainObject(first)) {
      if (isPlainObject(first.message) && typeof first.message.content === "string") {
        return { content: first.message.content, model };
      }
      if (typeof first.text === "string") {
        return { content: first.text, model };
      }
    }
  }
  if (typeof parsed.content === "string") {
    return { content: parsed.content, model };
  }
  throw new Error("OpenAI-compatible response missing choices[0].message.content");
}

function bridgeAbortSignal(signal?: AbortSignalLike): {
  readonly nativeSignal?: AbortSignal;
  readonly cleanup: () => void;
} {
  if (!signal || typeof globalThis.AbortController !== "function") {
    return { cleanup: () => {} };
  }
  const ctrl = new globalThis.AbortController();
  if (signal.aborted) {
    ctrl.abort(signal.reason);
    return { nativeSignal: ctrl.signal, cleanup: () => {} };
  }
  const onAbort = () => {
    ctrl.abort(signal.reason);
  };
  signal.addEventListener("abort", onAbort);
  return {
    nativeSignal: ctrl.signal,
    cleanup: () => {
      signal.removeEventListener("abort", onAbort);
    },
  };
}

async function postOpenAiChatCompletions(
  config: OpenAiEndpointConfig,
  messages: readonly OpenAiChatMessage[],
  signal?: AbortSignalLike,
  fetchImpl?: FetchLike,
): Promise<PrimaryLlmResponse> {
  if (signal?.aborted) {
    throw new Error("LLM request aborted before dispatch");
  }

  const endpoint = buildChatCompletionsUrl(config.baseUrl);
  const fetcher: FetchLike = fetchImpl ?? ((input, init) => globalThis.fetch(input, init));
  const model = config.model.trim();
  if (!model) {
    throw new Error("LLM model name is required");
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const apiKey = config.sessionApiKey?.trim();
  if (apiKey) {
    headers["Authorization"] = `Bearer ${apiKey}`;
  }

  const payload: Record<string, unknown> = {
    model,
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
    stream: false,
  };
  if (typeof config.temperature === "number" && Number.isFinite(config.temperature)) {
    payload.temperature = config.temperature;
  }
  if (
    typeof config.maxTokens === "number" &&
    Number.isInteger(config.maxTokens) &&
    config.maxTokens > 0
  ) {
    payload.max_tokens = config.maxTokens;
  }

  const bridged = bridgeAbortSignal(signal);
  try {
    const res = await fetcher(endpoint, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      ...(bridged.nativeSignal ? { signal: bridged.nativeSignal } : {}),
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}: ${text.slice(0, 240)}`);
    }
    const extracted = extractChatCompletionContent(text);
    return {
      content: extracted.content,
      model: extracted.model || model,
    };
  } finally {
    bridged.cleanup();
  }
}

/**
 * Creates a real OpenAI-compatible primary story LLM transport.
 * Works with local proxies (e.g. Ollama / LiteLLM / OpenAI-compatible gateways)
 * or direct endpoints using an ephemeral memory-only session API key.
 */
export function createOpenAiCompatiblePrimaryTransport(
  getConfig: () => OpenAiEndpointConfig,
  fetchImpl?: FetchLike,
): (req: PrimaryLlmRequest) => Promise<PrimaryLlmResponse> {
  return async (req: PrimaryLlmRequest): Promise<PrimaryLlmResponse> => {
    const config = getConfig();
    const fullMessages: OpenAiChatMessage[] = [];
    if (req.systemPrompt.trim().length > 0) {
      fullMessages.push({ role: "system", content: req.systemPrompt });
    }
    for (const msg of req.messages) {
      fullMessages.push(msg);
    }
    return postOpenAiChatCompletions(config, fullMessages, req.signal, fetchImpl);
  };
}

/**
 * Creates a real OpenAI-compatible sub-API extraction transport.
 * Bridges AbortSignalLike -> native AbortController and returns SubApiResponse.
 */
export function createOpenAiCompatibleSubApiTransport(
  getConfig: () => OpenAiEndpointConfig,
  fetchImpl?: FetchLike,
): (req: SubApiRequest) => Promise<SubApiResponse> {
  return async (req: SubApiRequest): Promise<SubApiResponse> => {
    const config = getConfig();
    const res = await postOpenAiChatCompletions(
      {
        ...config,
        temperature: config.temperature ?? 0.1,
        maxTokens: config.maxTokens ?? 1024,
      },
      [
        { role: "system", content: req.systemPrompt },
        { role: "user", content: req.userPrompt },
      ],
      req.signal,
      fetchImpl,
    );
    return {
      rawText: res.content,
      channel: "connection_manager",
    };
  };
}

export interface MemoryLlmSessionStore {
  getPublicConfig(): StandaloneLlmPublicConfig;
  getPrimaryEndpoint(): OpenAiEndpointConfig;
  getSubApiEndpoint(): OpenAiEndpointConfig;
  update(patch: StandaloneLlmSessionUpdate): StandaloneLlmPublicConfig;
  clearSessionKeys(): StandaloneLlmPublicConfig;
}

/**
 * Strictly memory-only session credential store for standalone host.
 * Guarantees zero persistence of API keys to localStorage/sessionStorage/IndexedDB/saves.
 */
export function createMemoryLlmSessionStore(
  initial: StandaloneLlmSessionUpdate = {},
): MemoryLlmSessionStore {
  let mode: StandaloneLlmMode = initial.mode ?? "offline_mock";
  let primaryBaseUrl = initial.primaryBaseUrl ?? "http://localhost:11434/v1";
  let primaryModel = initial.primaryModel ?? "gpt-4o-mini";
  let primarySessionApiKey = initial.primarySessionApiKey ?? "";
  let useSeparateSubApi = initial.useSeparateSubApi ?? false;
  let subApiBaseUrl = initial.subApiBaseUrl ?? "";
  let subApiModel = initial.subApiModel ?? "";
  let subApiSessionApiKey = initial.subApiSessionApiKey ?? "";

  const getPublicConfig = (): StandaloneLlmPublicConfig => ({
    mode,
    primaryBaseUrl,
    primaryModel,
    hasPrimaryKey: primarySessionApiKey.trim().length > 0,
    useSeparateSubApi,
    subApiBaseUrl,
    subApiModel,
    hasSubApiKey: subApiSessionApiKey.trim().length > 0,
  });

  const getPrimaryEndpoint = (): OpenAiEndpointConfig => ({
    baseUrl: primaryBaseUrl,
    model: primaryModel,
    ...(primarySessionApiKey.trim().length > 0
      ? { sessionApiKey: primarySessionApiKey.trim() }
      : {}),
  });

  const getSubApiEndpoint = (): OpenAiEndpointConfig => {
    if (!useSeparateSubApi) {
      return getPrimaryEndpoint();
    }
    const effectiveKey = subApiSessionApiKey.trim() || primarySessionApiKey.trim();
    return {
      baseUrl: subApiBaseUrl.trim() || primaryBaseUrl,
      model: subApiModel.trim() || primaryModel,
      ...(effectiveKey.length > 0 ? { sessionApiKey: effectiveKey } : {}),
    };
  };

  return {
    getPublicConfig,
    getPrimaryEndpoint,
    getSubApiEndpoint,
    update(patch: StandaloneLlmSessionUpdate): StandaloneLlmPublicConfig {
      if (patch.mode !== undefined) mode = patch.mode;
      if (patch.primaryBaseUrl !== undefined) primaryBaseUrl = patch.primaryBaseUrl;
      if (patch.primaryModel !== undefined) primaryModel = patch.primaryModel;
      if (patch.primarySessionApiKey !== undefined) {
        primarySessionApiKey = patch.primarySessionApiKey;
      }
      if (patch.useSeparateSubApi !== undefined) useSeparateSubApi = patch.useSeparateSubApi;
      if (patch.subApiBaseUrl !== undefined) subApiBaseUrl = patch.subApiBaseUrl;
      if (patch.subApiModel !== undefined) subApiModel = patch.subApiModel;
      if (patch.subApiSessionApiKey !== undefined) {
        subApiSessionApiKey = patch.subApiSessionApiKey;
      }
      return getPublicConfig();
    },
    clearSessionKeys(): StandaloneLlmPublicConfig {
      primarySessionApiKey = "";
      subApiSessionApiKey = "";
      return getPublicConfig();
    },
  };
}
