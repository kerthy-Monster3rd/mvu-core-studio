# Changelog

All notable changes to `mvu-core-studio` are documented in this file.
Versioning follows [Semantic Versioning](https://semver.org/) managed via Changesets.

## [Unreleased]

### Added
- **Phase 5**: Extracted `@mvu/importer-st` for SillyTavern character card and worldbook parsing; moved Masic v8.1.0 `<UpdateVariable>` DSL routes into `@mvu/plugin-masic-prompt-pack` (`createMasicDslRoutes`); added manifest-level `denoiseRules` and generic `PreRolledDicePool.pools`; wired `dslRoute`/`dslRoutes` through `@mvu/subapi` cleaner and orchestrator.
- **Phase 6**: Added zero-cast `MvuRulepackPreset` and `MvuPluginRegistrar` contracts in `@mvu/protocol`; introduced `@mvu/preset-masic` and `@mvu/preset-coc-ref`; refactored `@mvu/host-st` to assemble purely via presets and upgraded `stFloorMount` to render plugin-registered custom tags via `StructuredTagRegistry`.
- **Phase 7**: Upgraded `scripts/check-boundaries.mjs` with `CORE_DOMAIN_LEAKAGE` and `HOST_ST_DIRECT_PLUGIN_IMPORT` gates.
- **Phase 8**: Added Biome linting (`biome.json`), Vitest V8 coverage thresholds for core packages, Changesets release configuration, `LICENSE`, and `CONTRIBUTING.md`.
