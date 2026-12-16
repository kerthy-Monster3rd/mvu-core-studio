export { shouldSubmitOnEnter, detectCoarsePointer } from "./inputPolicy.js";
export type { EnterKeyPolicyInput } from "./inputPolicy.js";

export {
  SAFE_MARKDOWN_LRU_CAP,
  isSafeExternalUrl,
  parseInlineMarkdown,
  parseSafeMarkdown,
  createSafeMarkdownCache,
  SafeMarkdown,
} from "./safeMarkdown.js";
export type {
  MarkdownInlineNode,
  MarkdownBlockNode,
  SafeMarkdownCache,
  SafeMarkdownProps,
} from "./safeMarkdown.js";

export {
  MVU_UI_THEMES,
  MVU_UI_THEME_LIST,
  resolveUiThemeId,
} from "./themes.js";
export type { MvuUiThemeId, MvuUiThemeSpec } from "./themes.js";

export {
  stripMdKeyPrefix,
  stripWrapBold,
  stripBrackets,
  parsePipeSegments,
  classifyRollOutcome,
  detectAtmosphereFromTime,
  parseFightTag,
  parseCharacterTag,
  parseTimeTag,
  parseDirectorNotesTag,
  normalizeCustomTagNames,
  segmentStructuredMessage,
} from "./structuredTags.js";
export type {
  ClassifyRollOutcomeOptions,
  RollOutcome,
  TimeAtmosphere,
  FightCardMode,
  FightActionEntry,
  FightStatusEntry,
  FightCheckEntry,
  ParsedFightData,
  CharacterDetailEntry,
  ParsedCharacterData,
  ParsedTimeData,
  ParsedDirectorNotesData,
  SegmentStructuredMessageOptions,
  StructuredMessageSegment,
} from "./structuredTags.js";

export {
  FightTagCard,
  CharacterTagCard,
  TimeTagCard,
  DirectorNotesCard,
  CustomTagCardFallback,
  createStructuredTagRegistry,
  RichMessageContent,
} from "./StructuredTagCards.js";
export type {
  FightTagCardProps,
  CharacterTagCardProps,
  TimeTagCardProps,
  DirectorNotesCardProps,
  StructuredTagRenderContext,
  StructuredTagRenderer,
  StructuredTagRegistry,
  CustomTagCardFallbackProps,
  RichMessageContentProps,
} from "./StructuredTagCards.js";

export {
  DeclarativePanelRenderer,
  DeclarativePanelList,
  sortDeclarativePanels,
} from "./DeclarativePanelRenderer.js";
export type {
  DeclarativeActionDispatcher,
  DeclarativePanelRendererProps,
  DeclarativePanelListProps,
} from "./DeclarativePanelRenderer.js";

export {
  createCustomViewRegistry,
  createCustomViewBridge,
  CustomViewHost,
} from "./CustomViewHost.js";
export type {
  CustomViewRegistry,
  CreateStaticCustomViewBridgeOptions,
  CustomViewHostProps,
} from "./CustomViewHost.js";

export { StagedDraftBar } from "./StagedDraftBar.js";
export type { StagedDraftBarProps } from "./StagedDraftBar.js";

export { NeutralCardStage } from "./NeutralCardStage.js";
export type { NeutralCardStageProps } from "./NeutralCardStage.js";

export { StatusDrawer } from "./StatusDrawer.js";
export type {
  StatusDrawerProps,
  StatusDrawerTabId,
  UiModuleToggleItem,
  UiSubApiProfileOption,
  UiVisualPackStatus,
} from "./StatusDrawer.js";

export {
  WAL_IDB_DB_NAME,
  WAL_IDB_STORE_NAME,
  WAL_LOCALSTORAGE_KEY,
  createBrowserWalStore,
} from "./walStore.js";
export type {
  WalStorageBackend,
  BrowserWalStoreOptions,
  BrowserWalStore,
} from "./walStore.js";

export { MvuErrorBoundary } from "./MvuErrorBoundary.js";
export type { MvuErrorBoundaryProps } from "./MvuErrorBoundary.js";

export {
  MvuAcceptanceHud,
  shouldEnableAcceptanceHud,
} from "./MvuAcceptanceHud.js";
export type { MvuAcceptanceHudProps } from "./MvuAcceptanceHud.js";

export {
  DEFAULT_VISIBLE_MESSAGE_WINDOW,
  mountMvuShadowShell,
} from "./MvuShadowShell.js";
export type {
  MvuShadowShellProps,
  MountedShadowShell,
  ShellMessage,
} from "./MvuShadowShell.js";

export {
  NEUTRAL_CARD_STAGE_RENDERER_ID,
  createNeutralCardStageRenderer,
  createStageRendererRegistry,
} from "./stageRenderer.js";
export type {
  StageCueDirectorEntry,
  NeutralCardStageRendererHandle,
  StageRendererRegistry,
} from "./stageRenderer.js";

export {
  COLD_BLOB_IDB_DB_NAME,
  COLD_BLOB_IDB_STORE_NAME,
  MVU_PORTABLE_SAVE_FORMAT,
  MVU_PORTABLE_SAVE_SCHEMA_VERSION,
  computeColdBlobHash,
  collectColdBlobRefs,
  createBrowserColdBlobStore,
  exportPortableSave,
  importPortableSave,
} from "./coldBlobStore.js";
export type {
  ColdBlobStorageBackend,
  ColdBlobRecord,
  PutColdBlobOptions,
  ColdBlobReadResult,
  BrowserColdBlobStoreOptions,
  BrowserColdBlobStore,
  PortableSaveChatMessage,
  PortableSaveColdBlobEntry,
  PortableSavePackageBody,
  PortableSavePackage,
  ExportPortableSaveInput,
  ExportPortableSaveResult,
  ImportPortableSaveResult,
} from "./coldBlobStore.js";
