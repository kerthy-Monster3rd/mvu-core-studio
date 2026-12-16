import type { BeforeGenerateEvent, GenerateMode } from "@mvu/protocol";
import { DEFAULT_SWIPE_DEBOUNCE_MS, EXTENSION_SETTINGS_KEY } from "@mvu/protocol";
import { deepFreeze } from "../safety.js";

export interface ProbeAGoldenFixture {
  readonly probeId: "a";
  readonly stVersion: string;
  readonly promptPollutionMarker: string;
  readonly isolatedSubChannel: {
    readonly channelName: string;
    readonly serverMessageCount: number;
    readonly roles: readonly string[];
    readonly emittedGenStartedCount: number;
    readonly leakedPromptMarker: boolean;
  };
  readonly quietFallbackChannel: {
    readonly channelName: string;
    readonly serverMessageCount: number;
    readonly emittedEvent: BeforeGenerateEvent;
    readonly quietPromptSample: string;
    readonly expectedSkippedByGuard: boolean;
  };
  readonly concurrencyOverlap: {
    readonly subChannelStartMs: number;
    readonly subChannelEndMs: number;
    readonly mainGenerateStartMs: number;
    readonly mainGenerateEndMs: number;
    readonly overlappedClientSide: boolean;
  };
  readonly abortBehavior: {
    readonly clientAbortTriggerMs: number;
    readonly clientObservedAbortMs: number;
    readonly serverAbortedBeforeEnd: boolean;
    readonly lockedSwipeDebounceMs: number;
  };
}

export interface ProbeBMatrixEntry {
  readonly label: string;
  readonly rawType: string;
  readonly mode: GenerateMode;
  readonly quietPromptArg: string | null;
  readonly dryRun: boolean;
  readonly quietReentrancyDepth: number;
  readonly expectedSkippedByGuard: boolean;
  readonly expectedShouldWriteBack: boolean;
}

export interface ProbeBGoldenFixture {
  readonly probeId: "b";
  readonly stVersion: string;
  readonly matrix: readonly ProbeBMatrixEntry[];
}

export interface ProbeCGoldenFixture {
  readonly probeId: "c";
  readonly chatId: string;
  readonly assistantMessageIndex: number;
  readonly saveApiResolvedFromContext: string;
  readonly turnUid: string;
  readonly initialSwipe0: {
    readonly swipeUid: string;
    readonly sendDate: string;
    readonly content: string;
  };
  readonly newlyGeneratedSwipe1: {
    readonly shallowCopiedSwipeUid: string;
    readonly sendDate: string;
    readonly content: string;
  };
  readonly newlyGeneratedSwipe2: {
    readonly swipeUid: string;
    readonly sendDate: string;
    readonly content: string;
  };
  readonly roundTripSwitchSequence: readonly (0 | 1)[];
  readonly deletedMiddleSwipeIndex: 1;
  readonly postReloadPersisted: {
    readonly activeSwipeIndex: 1;
    readonly sendDate: string;
    readonly survivingSwipeCount: 2;
    readonly survivingSwipeUids: readonly [string, string];
  };
}

export interface ProbeDGoldenFixture {
  readonly probeId: "d";
  readonly allowedDistFiles: readonly [string, string];
  readonly bundleSizeKb: number;
  readonly runtimeProcessEnvRefs: 0;
  readonly extensionMounted: true;
  readonly consoleErrorCount: 0;
  readonly pageErrorCount: 0;
}

export interface ProbeEGoldenFixture {
  readonly probeId: "e";
  readonly viewportWidthPx: 390;
  readonly viewportHeightPx: 844;
  readonly pointerCoarse: true;
  readonly overlayScrollWidthPx: 390;
  readonly overlayClientWidthPx: 390;
  readonly hasRemInShadowCss: false;
  readonly minTouchTargetPx: 44;
  readonly touchInputSequence: readonly ["line1", "Enter", "line2"];
  readonly expectedTouchValue: "line1\nline2";
  readonly docKeydownLeakedCount: 0;
  readonly promptStoreKey: typeof EXTENSION_SETTINGS_KEY;
  readonly promptValueBeforeChatSwitch: string;
  readonly promptValueAfterChatSwitch: "";
  readonly samePromptContainerRefAfterClearChat: false;
}

export interface ProbeFGoldenFixture {
  readonly probeId: "f";
  readonly releaseBranch: "st-release";
  readonly v001Files: readonly string[];
  readonly duplicatePublishSkipped: true;
  readonly v002Files: readonly string[];
  readonly removedLegacyFiles: readonly string[];
  readonly ffOnlyPullExitCode: 0;
  readonly forcePushUsed: false;
}

export interface M0GoldenReplaySuite {
  readonly environment: {
    readonly stVersion: "1.19.1";
    readonly stCommit: "82b64a4";
    readonly viewport: "390x844";
    readonly consoleErrors: 0;
    readonly pageErrors: 0;
  };
  readonly probeA: ProbeAGoldenFixture;
  readonly probeB: ProbeBGoldenFixture;
  readonly probeC: ProbeCGoldenFixture;
  readonly probeD: ProbeDGoldenFixture;
  readonly probeE: ProbeEGoldenFixture;
  readonly probeF: ProbeFGoldenFixture;
}

export const GOLDEN_PROBE_A_SUBAPI_AND_ABORT: ProbeAGoldenFixture = deepFreeze({
  probeId: "a",
  stVersion: "1.19.1",
  promptPollutionMarker: "MARKER_EXT_PROMPT_FOR_POLLUTION_CHECK",
  isolatedSubChannel: {
    channelName: "connection_manager",
    serverMessageCount: 1,
    roles: ["user"],
    emittedGenStartedCount: 0,
    leakedPromptMarker: false,
  },
  quietFallbackChannel: {
    channelName: "quiet_fallback",
    serverMessageCount: 7,
    emittedEvent: {
      mode: "normal",
      dryRun: false,
      rawType: "quiet",
      quietReentrancyDepth: 0,
    },
    quietPromptSample: "[QUIET_PROBE] extract state delta",
    expectedSkippedByGuard: true,
  },
  concurrencyOverlap: {
    subChannelStartMs: 1797052426814,
    subChannelEndMs: 1797052428101,
    mainGenerateStartMs: 1797052427448,
    mainGenerateEndMs: 1797052427555,
    overlappedClientSide: true,
  },
  abortBehavior: {
    clientAbortTriggerMs: 350,
    clientObservedAbortMs: 351,
    serverAbortedBeforeEnd: false,
    lockedSwipeDebounceMs: DEFAULT_SWIPE_DEBOUNCE_MS,
  },
});

export const GOLDEN_PROBE_B_GENERATION_MATRIX: ProbeBGoldenFixture = deepFreeze({
  probeId: "b",
  stVersion: "1.19.1",
  matrix: [
    {
      label: "normal_dry_run",
      rawType: "normal",
      mode: "normal",
      quietPromptArg: null,
      dryRun: true,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: true,
      expectedShouldWriteBack: true,
    },
    {
      label: "normal_live",
      rawType: "normal",
      mode: "normal",
      quietPromptArg: null,
      dryRun: false,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: false,
      expectedShouldWriteBack: true,
    },
    {
      label: "swipe_live",
      rawType: "swipe",
      mode: "swipe",
      quietPromptArg: null,
      dryRun: false,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: false,
      expectedShouldWriteBack: true,
    },
    {
      label: "regenerate_live",
      rawType: "regenerate",
      mode: "regenerate",
      quietPromptArg: null,
      dryRun: false,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: false,
      expectedShouldWriteBack: true,
    },
    {
      label: "continue_live",
      rawType: "continue",
      mode: "continue",
      quietPromptArg: null,
      dryRun: false,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: false,
      expectedShouldWriteBack: true,
    },
    {
      label: "impersonate_live",
      rawType: "impersonate",
      mode: "impersonate",
      quietPromptArg: null,
      dryRun: false,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: false,
      expectedShouldWriteBack: false,
    },
    {
      label: "quiet_subapi_fallback",
      rawType: "quiet",
      mode: "normal",
      quietPromptArg: "[QUIET_PROBE] extract state delta",
      dryRun: false,
      quietReentrancyDepth: 0,
      expectedSkippedByGuard: true,
      expectedShouldWriteBack: true,
    },
  ],
});

export const GOLDEN_PROBE_C_SWIPE_LIFECYCLE: ProbeCGoldenFixture = deepFreeze({
  probeId: "c",
  chatId: "Seraphina - 2026-12-12@05h16m06s913ms",
  assistantMessageIndex: 2,
  saveApiResolvedFromContext: "saveChat",
  turnUid: "turn-probe-c-001",
  initialSwipe0: {
    swipeUid: "swipe-uid-0",
    sendDate: "2026-12-12T05:16:08.100Z",
    content: "Seraphina draws her lantern as mist rolls over the cobbles.",
  },
  newlyGeneratedSwipe1: {
    shallowCopiedSwipeUid: "swipe-uid-0",
    sendDate: "2026-12-12T05:16:10.250Z",
    content: "Seraphina checks the iron gate and listens for approaching boots.",
  },
  newlyGeneratedSwipe2: {
    swipeUid: "swipe-uid-2",
    sendDate: "2026-12-12T05:16:12.468Z",
    content: "Seraphina raises her staff, igniting a pale blue ward against the gale.",
  },
  roundTripSwitchSequence: [1, 0, 1, 0],
  deletedMiddleSwipeIndex: 1,
  postReloadPersisted: {
    activeSwipeIndex: 1,
    sendDate: "2026-12-12T05:16:12.468Z",
    survivingSwipeCount: 2,
    survivingSwipeUids: ["swipe-uid-0", "swipe-uid-2"],
  },
});

export const GOLDEN_PROBE_D_HOST_ST_BUNDLE: ProbeDGoldenFixture = deepFreeze({
  probeId: "d",
  allowedDistFiles: ["index.js", "manifest.json"],
  bundleSizeKb: 369.6,
  runtimeProcessEnvRefs: 0,
  extensionMounted: true,
  consoleErrorCount: 0,
  pageErrorCount: 0,
});

export const GOLDEN_PROBE_E_VIEWPORT_AND_CHAT_RESET: ProbeEGoldenFixture = deepFreeze({
  probeId: "e",
  viewportWidthPx: 390,
  viewportHeightPx: 844,
  pointerCoarse: true,
  overlayScrollWidthPx: 390,
  overlayClientWidthPx: 390,
  hasRemInShadowCss: false,
  minTouchTargetPx: 44,
  touchInputSequence: ["line1", "Enter", "line2"],
  expectedTouchValue: "line1\nline2",
  docKeydownLeakedCount: 0,
  promptStoreKey: EXTENSION_SETTINGS_KEY,
  promptValueBeforeChatSwitch: "MVU_STATE_BEFORE_SWITCH",
  promptValueAfterChatSwitch: "",
  samePromptContainerRefAfterClearChat: false,
});

export const GOLDEN_PROBE_F_ST_RELEASE_FF_ONLY: ProbeFGoldenFixture = deepFreeze({
  probeId: "f",
  releaseBranch: "st-release",
  v001Files: ["index.js", "legacy-v1.txt", "manifest.json"],
  duplicatePublishSkipped: true,
  v002Files: ["index.js", "manifest.json"],
  removedLegacyFiles: ["legacy-v1.txt"],
  ffOnlyPullExitCode: 0,
  forcePushUsed: false,
});

export const M0_GOLDEN_REPLAY_SUITE: M0GoldenReplaySuite = deepFreeze({
  environment: {
    stVersion: "1.19.1",
    stCommit: "82b64a4",
    viewport: "390x844",
    consoleErrors: 0,
    pageErrors: 0,
  },
  probeA: GOLDEN_PROBE_A_SUBAPI_AND_ABORT,
  probeB: GOLDEN_PROBE_B_GENERATION_MATRIX,
  probeC: GOLDEN_PROBE_C_SWIPE_LIFECYCLE,
  probeD: GOLDEN_PROBE_D_HOST_ST_BUNDLE,
  probeE: GOLDEN_PROBE_E_VIEWPORT_AND_CHAT_RESET,
  probeF: GOLDEN_PROBE_F_ST_RELEASE_FF_ONLY,
});
