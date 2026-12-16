---
name: mvu-visual-verify
description: Run L3 headless Chromium CDP visual acceptance checks on @mvu/host-mock (desktop 1280x800, mobile 390x844, Shadow DOM drawer states, zero console/page/HTTP errors, zero horizontal overflow, optional contact sheet PNG). Do NOT use for unit tests (Vitest), TypeScript/Biome linting, host-st bundle verification, or non-UI kernel logic changes.
---

# MVU L3 Visual Verification (`mvu-visual-verify`)

Portable L3 visual acceptance workflow for Gemini and Google Antigravity (`agy`). Runs `/usr/bin/chromium` in headless CDP mode against the built `@mvu/host-mock` bundle with zero extra npm/pip dependencies.

## When to Use

- After editing UI, Shadow DOM CSS (`packages/ui`), stage renderers, or `@mvu/host-mock`.
- Before releasing or signing off on responsive desktop (`1280x800`) and mobile (`390x844`) layouts.
- When generating a stitched 2xN Visual Acceptance Contact Sheet PNG for review.

## When NOT to Use (Negative Triggers)

- Pure kernel/protocol/plugin logic edits with no UI impact (run `npm test` instead).
- Static lint, format, or typecheck gates (run `npx biome check` / `npm run typecheck`).
- `@mvu/host-st` manifest or bundle-size budget verification (run `node scripts/verify-host-st.mjs`).

## Prerequisites

- Built host-mock bundle at `packages/host-mock/dist`.
- System `/usr/bin/chromium` and Python 3 with `websockets`, `PIL` (Pillow), and `numpy`.

## Standard Commands

1. **Build & run visual acceptance (JSON summary + screenshots in `/tmp/mvu-visual`):**

```bash
npm run build -w @mvu/host-mock && python3 scripts/verify-visual.py
```

2. **Generate a stitched Visual Acceptance Contact Sheet PNG:**

```bash
npm run build -w @mvu/host-mock && python3 scripts/verify-visual.py \
  --out-dir /tmp/mvu-visual \
  --sheet /tmp/mvu-visual/mvu-visual-acceptance.png
```

3. **Verify with HUD overlay enabled (`?mvu_hud=1`):**

```bash
python3 scripts/verify-visual.py --hud --sheet /tmp/mvu-visual/mvu-visual-hud.png
```

## CLI Flags

- `--dist-dir <path>`: Built `host-mock` directory (default: `packages/host-mock/dist`).
- `--out-dir <path>`: Individual PNG output directory (default: `/tmp/mvu-visual`).
- `--sheet <path>`: Optional path for stitched 2xN labeled contact sheet PNG.
- `--hud`: Append `?mvu_hud=1` to the preview URL.
- `--port <int>`: Preferred local HTTP server port (default: `4179`, auto-falls back if busy).
- `--cdp-port <int>`: Preferred Chromium CDP port (default: `9222`, auto-falls back if busy).

## Pass / Fail Gate

Exit code `0` requires **all** of the following:
- `console_errors == 0`
- `page_errors == 0`
- `http_errors == 0` (no local 4xx/5xx responses)
- `overflow == false` (`document.documentElement.scrollWidth <= window.innerWidth + 2`) across every captured desktop (`1280x800`) and mobile (`390x844`) state.

Non-zero exit (`1`) indicates a visual or runtime regression; inspect `console_error_details`, `page_error_details`, `http_error_details`, and the captured PNGs in `--out-dir`.
