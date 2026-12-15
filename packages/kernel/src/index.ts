export {
  fnv1a32,
  fnv1aHex,
  normalizeContentForFingerprint,
  computeContentFingerprint,
  createMulberry32,
  createTurnPrng,
  createDeterministicUid
} from "./hash.js";

export type {
  SerializationFailureReason,
  SerializationCheckResult
} from "./safety.js";
export {
  isPlainObject,
  assertJsonSerializable,
  deepFreeze,
  deepClonePlain
} from "./safety.js";

export type { FullSnapshotCodecOptions } from "./codec.js";
export {
  FULL_SNAPSHOT_CODEC_ID,
  createFullSnapshotCodec
} from "./codec.js";

export type {
  SwipeExtraMirror,
  CreateAssistantFloorInput,
  RegisterNewSwipeInput,
  RegisterNewSwipeResult,
  DeleteSwipeResult
} from "./identity.js";
export {
  createSwipeExtraMirror,
  createAssistantFloorRecord,
  registerNewSwipe,
  applySwipeStateUpdate,
  switchActiveSwipe,
  deleteSwipeByUid
} from "./identity.js";

export type {
  AncestorLookupResult,
  PromptContextPlan,
  TimelineMutationResult
} from "./ancestor.js";
export {
  shouldSkipBeforeGenerate,
  findAncestorCommittedFloor,
  buildPromptContextPlan,
  markDownstreamStale,
  editFloorContent,
  deleteFloorAndMarkDownstreamStale
} from "./ancestor.js";

export type {
  IssueTokenInput,
  ConcurrencyTokenManagerOptions,
  ConcurrencyTokenManager
} from "./token.js";
export {
  canTransitionFloorStatus,
  assertFloorStatusTransition,
  createConcurrencyTokenManager
} from "./token.js";

export type {
  PluginErrorPhase,
  PluginExecutionError,
  CommitTurnInput,
  CommitFailureReason,
  CommitTurnResult,
  DispatchFailureCode,
  DispatchActionInput,
  DispatchActionResult,
  TickClockInput,
  EngineAssembleContextInput,
  KernelEngineOptions,
  KernelEngine
} from "./engine.js";
export { createKernelEngine } from "./engine.js";

export type { PreRolledCustomDiceEntry, PreRolledDicePoolInput, PreRolledDicePool } from "./rng.js";
export {
  createDeterministicRng,
  mergeDicePoolSpecs,
  generatePreRolledDicePool,
  formatPreRolledDicePool
} from "./rng.js";

export type { ModuleToggleResult, PluginEventGraphNode, PluginEventGraphReport, RealmManager } from "./realm.js";
export { resolveModuleManifest, validatePluginEventGraph, createRealmManager } from "./realm.js";

export type { CommitDraftStepInput, StagedDraftManager } from "./stagedDraft.js";
export { DEFAULT_LOGICAL_CLOCK, createStagedDraftManager } from "./stagedDraft.js";

export type { HistoryDenoiseRule, DenoisableMessage } from "./denoiser.js";
export {
  DEFAULT_HISTORY_DENOISE_RULES,
  denoiseHistoryMessage,
  denoiseHistoryMessages,
  mergeHistoryDenoiseRules
} from "./denoiser.js";

export type {
  LayerAModulePrompt,
  ContextAssemblerInput,
  AssembledLayerA,
  AssembledLayerB,
  AssembledLayerC,
  AssembledContext
} from "./contextAssembler.js";
export { DEFAULT_MAX_CODEX_BYTES, assembleContext } from "./contextAssembler.js";

export type { WalRecoveryPlan } from "./wal.js";
export {
  createWalEntry,
  appendWalEntry,
  appendWalEntryWithGlobalLruCap,
  matchWalEntryForRecovery,
  planWalRecovery
} from "./wal.js";

export type {
  ProbeAGoldenFixture,
  ProbeBMatrixEntry,
  ProbeBGoldenFixture,
  ProbeCGoldenFixture,
  ProbeDGoldenFixture,
  ProbeEGoldenFixture,
  ProbeFGoldenFixture,
  M0GoldenReplaySuite
} from "./fixtures/m0GoldenFixtures.js";
export {
  GOLDEN_PROBE_A_SUBAPI_AND_ABORT,
  GOLDEN_PROBE_B_GENERATION_MATRIX,
  GOLDEN_PROBE_C_SWIPE_LIFECYCLE,
  GOLDEN_PROBE_D_HOST_ST_BUNDLE,
  GOLDEN_PROBE_E_VIEWPORT_AND_CHAT_RESET,
  GOLDEN_PROBE_F_ST_RELEASE_FF_ONLY,
  M0_GOLDEN_REPLAY_SUITE
} from "./fixtures/m0GoldenFixtures.js";

export type { BuildIsolatedWorldDomainInput } from "./worldImport.js";
export {
  MAX_WORLDBOOK_ENTRIES,
  MAX_LORE_ENTRY_CHARS,
  MAX_CARD_FIELD_CHARS,
  importCharacterCardJson,
  importWorldbookJson,
  buildIsolatedWorldDomain
} from "./worldImport.js";
