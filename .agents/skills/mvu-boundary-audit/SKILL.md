---
name: mvu-boundary-audit
description: Run MVU Core Studio architecture boundary, public API barrel, and zero-suppression redline audits (`scripts/check-boundaries.mjs`, `scripts/check-public-api.mjs`, Biome lint). Use when verifying cross-package imports, UI/core/host domain isolation, public exports, or redline compliance before committing. Do NOT use for full L1-L4 release verification, host-st bundle budgets, changesets, or general feature coding.
---

# MVU Boundary & Redline Audit

Execute this audit whenever code changes touch `packages/`, cross-package imports, public barrels (`src/index.ts` / `src/index.tsx`), or Shadow DOM styles.

## 1. AST Architecture & Domain Leakage Audit

Run the AST boundary guard:

```bash
node scripts/check-boundaries.mjs
```

Verify zero violations across all enforced rules:
- **Star-topology layer matrix**:
  - `@mvu/protocol`: zero workspace dependencies, zero DOM/Node globals.
  - `@mvu/kernel`, `@mvu/subapi`, `@mvu/plugin-*`, `@mvu/importer-*`, `@mvu/pixel-core`: may import `@mvu/protocol` only; zero DOM/Node globals; no plugin-to-plugin imports.
  - `@mvu/ui`, `@mvu/view-*`, `@mvu/stage-hd2d`, `@mvu/studio-paint`: may import `@mvu/protocol`, `@mvu/kernel`, `@mvu/subapi`, `@mvu/pixel-core`; no hardcoded `@mvu/plugin-*` imports or SillyTavern globals.
  - `@mvu/host-mock` and `@mvu/host-st`: mutually isolated; `@mvu/host-st` is the sole SillyTavern bridge and must assemble plugins via `@mvu/preset-*`.
- **Domain leakage gates**:
  - `CORE_DOMAIN_LEAKAGE`: `@mvu/protocol`, `@mvu/kernel`, and `@mvu/subapi` must not reference domain or host tokens (`masic`, `d20-combat`, `items-economy`, `SillyTavern`).
  - `UI_DOMAIN_LEAKAGE`: `packages/ui/src` must remain domain- and host-agnostic (no `masic`, `SillyTavern`, or `TavernHelper`).
  - `HOST_ST_DIRECT_PLUGIN_IMPORT` & `HOST_ST_DOMAIN_LEAKAGE`: `packages/host-st/src` must delegate domain logic to `MvuRulepackPreset`.
- **Constitution cap**: `GEMINI.md` must remain `<= 15 KB (15,360 B)` (`GEMINI_SIZE_LIMIT`).

## 2. Public API & Workspace Manifest Audit

Run the public API validator:

```bash
node scripts/check-public-api.mjs
```

Confirm `[check-public-api] PASS`:
- Every `packages/**/package.json` declares a valid unique `name`, semver `version`, and resolvable entry point (`exports["."]`, `main`, or `src/index.ts(x)`).
- Public barrels (`src/index.ts` / `src/index.tsx`) do not re-export `.test.` files or leak `: any` / `as any` on exported lines.
- All internal workspace dependencies in `dependencies` / `peerDependencies` resolve to existing workspace packages.

## 3. Zero-Suppression & CSS Redline Checks

Run Biome lint with warnings promoted to errors:

```bash
npx biome lint --error-on-warnings .
```

Zero-tolerance redlines (enforced by Biome + `check-boundaries.mjs`):
- **Type safety**: No `: any`, `as any`, `<any>`, or `as unknown as` (including multi-line casts).
- **Suppressions**: No `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, `eslint-disable`, `biome-ignore`, or `oxlint-disable`.
- **Shadow DOM units**: No `rem` units in CSS or TSX inline/template styles; use `px` or `:host` CSS variables.

## 4. Remediation Rules

1. Fix every reported violation at the architectural root cause—never add suppression comments or relax thresholds.
2. Do not modify protected governance files (`.github/`, `scripts/`, `biome.json`, `tsconfig*.json`, `package.json`, `GEMINI.md`) unless explicitly authorized in the current task.
3. Re-run all three commands until every check exits `0`.
