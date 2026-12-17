# Contributing to MVU Core Studio

## Architecture Principles
- **Protocol-First & Zero-DOM Core**: `@mvu/protocol`, `@mvu/kernel`, `@mvu/subapi`, `@mvu/plugin-*`, `@mvu/importer-*`, and `@mvu/pixel-core` must remain 100% DOM-free.
- **Zero Domain Leakage in Core**: Do not reference specific rulesets or host platforms inside `@mvu/protocol`, `@mvu/kernel`, or `@mvu/subapi`.
- **Preset-Driven Host Assembly**: `@mvu/host-st` must assemble business plugins exclusively through `@mvu/preset-*` (`MvuRulepackPreset`).

## Local Development & Verification
```bash
npm ci
npm run check
```

Every pull request must pass the full `npm run check` gate:
1. TypeScript strict project build (`tsc --build`) and test typecheck
2. Vitest unit & integration suite with core coverage thresholds
3. Biome lint check (`npm run lint`)
4. AST architecture boundary guard (`npm run check:boundaries`)
5. Production bundle build (`host-mock` & `host-st`) and single-file contract verification (`npm run check:host-st`)

## Creating New Modules
Use the built-in module scaffold:
```bash
npm run create:module -- my-module
```

## Versioning & Releases
Record user-facing changes by adding a `.changeset/<slug>.md` release note entry with frontmatter listing the bumped `@mvu/*` packages and semver bump type (`patch` / `minor` / `major`).
