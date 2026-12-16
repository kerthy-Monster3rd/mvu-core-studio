---
name: mvu-release-gate
description: Execute the MVU Core Studio L1-L4 release verification workflow, `.changeset` external package release prep, `verify-host-st.mjs` bundle budget checks, and PR merge governance. Use before opening a release PR, merging to `main`, or publishing packages/extensions. Do NOT use for isolated boundary-only checks, module scaffolding, or routine feature implementation.
---

# MVU Release Gate (L1–L4)

Run the four-tier release gate before marking any release PR ready or shipping external packages.

## 1. L1–L4 Verification Matrix

### L1 — Typecheck, Lint & Format
```bash
npm run typecheck
npx biome lint --error-on-warnings .
npx biome format .
```
- Confirms strict TypeScript project references (`tsc --build`) and test types (`tsconfig.test.json`).
- Enforces zero warnings, zero `any`, zero suppression comments, and canonical formatting (`biome format .` checks without writing in Biome v2).

### L2 — Unit, Integration & Coverage
```bash
npm run test:coverage
```
- Runs `vitest run --coverage` across the workspace.
- Never delete or weaken tests, assertions, or coverage thresholds to pass L2.

### L3 — Architecture Boundary & Public API
```bash
npm run check:boundaries
node scripts/check-public-api.mjs
```
- Validates star-topology imports, zero-DOM core, `UI_DOMAIN_LEAKAGE` / `CORE_DOMAIN_LEAKAGE`, public barrels, and workspace dependency integrity.

### L4 — Dual-Host Build & `host-st` Bundle Budgets
```bash
npm run build
npm run check:host-st
```
`scripts/verify-host-st.mjs` enforces all production extension contracts on `packages/host-st/dist`:
- **Strict file whitelist**: root contains only `manifest.json`, flat `index.js`, and optional `chunks/*.js` (no `.map`, no extra directories, no `css` field in `manifest.json`).
- **Lazy-entry budget**: `index.js` must be `<= 4 KB` (4096 bytes).
- **Zero runtime `process.env`**: AST scan across `index.js` and every `chunks/*.js` file must find 0 hits.
- **Mobile & scaffold guards**: verifies `packages/ui/src/shell.css` `390x844` Shadow DOM guards (`:host`, `max-width: 100vw`, `overflow-x: hidden`, no `min-width > 390px`) and `create-module.mjs` smoke generation.

### Unified Release Command
```bash
npm run check && node scripts/check-public-api.mjs
```

## 2. External Package Releases (`.changeset`)

When publishing external or user-facing workspace packages:
1. Check `.changeset/config.json` (`baseBranch: "main"`, `updateInternalDependencies: "patch"`).
2. Create a changeset file in `.changeset/<slug>.md` (via `npm run changeset` or standard frontmatter listing bumped `@mvu/*` packages and semver bump type `patch`/`minor`/`major`, followed by a concise summary).
3. Ensure `package.json` `exports["."]`, `version`, and barrels pass `node scripts/check-public-api.mjs`.

## 3. PR Merge & Release Branch Governance

- **Staging discipline**: stage only task-whitelisted paths with explicit `git add <path>`; never run `git add -A`, `git add -u`, or `git add .`.
- **History protection**: never push directly to `main`, never force-push (`-f` / `--force-with-lease`), and never run `git reset`, `git rebase`, `git commit --amend`, or `git stash`.
- **Merge control**: default merge is human-executed via the protected GitHub PR UI after CI is green; only run `gh pr merge` when explicitly authorized in the current turn.
- **Automated `st-release`**: `.github/workflows/publish-st-ext.yml` runs on `main` push after `npm run check` and appends linear fast-forward commits to `st-release` without force-pushing.
