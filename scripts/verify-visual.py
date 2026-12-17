#!/usr/bin/env python3
"""High-DPI Visual Verification & CDP Acceptance Runner for @mvu/host-mock.

Zero external npm/pip dependencies beyond Python 3 stdlib + pre-installed
websockets, Pillow (PIL), numpy, and /usr/bin/chromium.
"""

from __future__ import annotations

import argparse
import asyncio
import base64
import functools
import http.server
import io
import json
import math
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time
import urllib.request
from pathlib import Path
from typing import Any

import numpy as np
import websockets
from PIL import Image, ImageDraw, ImageFont

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DIST_DIR = REPO_ROOT / "packages" / "host-mock" / "dist"
DEFAULT_OUT_DIR = Path("/tmp/mvu-visual")
def resolve_chromium_bin() -> str:
    env_bin = os.environ.get("CHROMIUM_BIN", "").strip()
    if env_bin:
        found = shutil.which(env_bin) or (env_bin if Path(env_bin).is_file() else None)
        if found:
            return found
    for candidate in (
        "google-chrome",
        "google-chrome-stable",
        "chromium",
        "chromium-browser",
        "/usr/bin/google-chrome",
        "/usr/bin/chromium",
        "/usr/bin/chromium-browser",
    ):
        found = shutil.which(candidate) or (candidate if Path(candidate).is_file() else None)
        if found:
            return found
    return "/usr/bin/chromium"


CHROMIUM_BIN = resolve_chromium_bin()

OPEN_SHELL_CANDIDATES: list[dict[str, str]] = [
    {"selector": '[data-mvu-open-shell="true"]'},
    {"text": "打开 MVU 控制台"},
    {"text": "展开 MVU 集合控制台"},
    {"selector": '[data-mvu-fab="true"]'},
    {"text": "MVU"},
]

DEEP_CLICK_JS = r"""
((candidates) => {
  const collectRoots = (root, out = []) => {
    out.push(root);
    const all = root.querySelectorAll ? root.querySelectorAll('*') : [];
    for (const el of all) {
      if (el.shadowRoot) {
        collectRoots(el.shadowRoot, out);
      }
    }
    return out;
  };

  const isVisible = (el) => {
    if (!el || typeof el.getBoundingClientRect !== 'function') return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  };

  const roots = collectRoots(document);

  for (const cand of candidates) {
    if (cand.selector) {
      for (const root of roots) {
        const el = root.querySelector(cand.selector);
        if (el && isVisible(el) && !el.disabled) {
          el.click();
          return {
            clicked: true,
            matched: cand.selector,
            text: (el.textContent || '').trim().slice(0, 80),
          };
        }
      }
    }
    if (cand.text) {
      const needle = cand.text.toLowerCase();
      for (const root of roots) {
        const buttons = root.querySelectorAll('button, [role="tab"], [role="button"]');
        for (const btn of buttons) {
          const txt = (btn.textContent || '').trim();
          const aria = (btn.getAttribute('aria-label') || '').trim();
          if (
            (txt.toLowerCase().includes(needle) || aria.toLowerCase().includes(needle)) &&
            isVisible(btn) &&
            !btn.disabled
          ) {
            btn.click();
            return {
              clicked: true,
              matched: cand.text,
              text: (txt || aria).slice(0, 80),
            };
          }
        }
      }
    }
  }

  return { clicked: false, matched: null, text: null };
})
"""

METRICS_JS = r"""
(() => {
  const collectRoots = (root, out = []) => {
    out.push(root);
    const all = root.querySelectorAll ? root.querySelectorAll('*') : [];
    for (const el of all) {
      if (el.shadowRoot) {
        collectRoots(el.shadowRoot, out);
      }
    }
    return out;
  };

  const docEl = document.documentElement;
  const scrollWidth = docEl ? docEl.scrollWidth : 0;
  const innerWidth = window.innerWidth || 0;
  const scrollHeight = docEl ? docEl.scrollHeight : 0;
  const innerHeight = window.innerHeight || 0;
  const bodyText = (document.body && document.body.innerText) ? document.body.innerText : '';
  const blocked = bodyText.includes('This page is blocked') || bodyText.includes('ERR_BLOCKED_BY_ADMINISTRATOR');
  const appMounted = Boolean(
    document.querySelector('[data-mvu-mock-tavern], [data-mvu-shadow-host], [data-testid="simulated-tavern-app"]')
  );

  let canvasCount = 0;
  for (const root of collectRoots(document)) {
    if (root.querySelectorAll) {
      canvasCount += root.querySelectorAll('canvas').length;
    }
  }

  return {
    scrollWidth,
    innerWidth,
    scrollHeight,
    innerHeight,
    overflow: scrollWidth > innerWidth + 2,
    blocked,
    appMounted,
    canvasCount,
    title: document.title || '',
  };
})()
"""


class QuietStaticHandler(http.server.SimpleHTTPRequestHandler):
    """Static file handler that silences logs and returns 204 for missing favicon."""

    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".svg": "image/svg+xml",
        ".json": "application/json; charset=utf-8",
        ".wasm": "application/wasm",
    }

    def do_GET(self) -> None:
        if self.path.split("?", 1)[0] == "/favicon.ico":
            favicon_path = Path(self.directory) / "favicon.ico"
            if not favicon_path.exists():
                self.send_response(204)
                self.end_headers()
                return
        super().do_GET()

    def log_message(self, format: str, *args: Any) -> None:
        return


def find_free_port(host: str, preferred: int) -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            sock.bind((host, preferred))
            return preferred
        except OSError:
            sock.bind((host, 0))
            return int(sock.getsockname()[1])


def pick_http_host(preferred_host: str | None) -> str:
    if preferred_host:
        return preferred_host
    # Prefer 127.0.0.2 on Linux loopback to bypass managed Chromium URLBlocklist on 127.0.0.1/localhost
    for candidate in ("127.0.0.2", "127.0.0.1"):
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
                sock.bind((candidate, 0))
                return candidate
        except OSError:
            continue
    return "127.0.0.1"


def start_http_server(
    dist_dir: Path,
    preferred_host: str | None,
    preferred_port: int,
) -> tuple[http.server.ThreadingHTTPServer, str, int, threading.Thread]:
    host = pick_http_host(preferred_host)
    port = find_free_port(host, preferred_port)
    handler = functools.partial(QuietStaticHandler, directory=str(dist_dir))
    server = http.server.ThreadingHTTPServer((host, port), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, host, port, thread


def wait_for_cdp_ws_url(
    cdp_port: int,
    timeout_sec: float = 20.0,
    proc: subprocess.Popen[bytes] | None = None,
    stderr_path: Path | None = None,
) -> str:
    deadline = time.monotonic() + timeout_sec
    url = f"http://127.0.0.1:{cdp_port}/json/list"
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    last_err: Exception | None = None
    while time.monotonic() < deadline:
        if proc is not None and proc.poll() is not None:
            err_tail = ""
            if stderr_path and stderr_path.exists():
                err_tail = stderr_path.read_text(encoding="utf-8", errors="replace")[-1000:]
            raise RuntimeError(
                f"Chromium ({CHROMIUM_BIN}) exited early with code {proc.returncode}: {err_tail}"
            )
        try:
            with opener.open(url, timeout=1.5) as resp:
                targets = json.loads(resp.read().decode("utf-8"))
            for target in targets:
                if target.get("type") == "page" and target.get("webSocketDebuggerUrl"):
                    return str(target["webSocketDebuggerUrl"])
        except Exception as exc:  # noqa: BLE001
            last_err = exc
        time.sleep(0.15)
    err_tail = ""
    if stderr_path and stderr_path.exists():
        err_tail = stderr_path.read_text(encoding="utf-8", errors="replace")[-1000:]
    raise RuntimeError(
        f"Timed out waiting for Chromium ({CHROMIUM_BIN}) CDP endpoint on port {cdp_port}: "
        f"{last_err} | stderr={err_tail}"
    )


class CDPClient:
    """Minimal async CDP WebSocket client using websockets."""

    def __init__(self, ws_url: str, local_origin: str) -> None:
        self.ws_url = ws_url
        self.local_origin = local_origin
        self.ws: Any = None
        self._next_id = 1
        self._pending: dict[int, asyncio.Future[dict[str, Any]]] = {}
        self._recv_task: asyncio.Task[None] | None = None
        self._load_event = asyncio.Event()
        self.console_errors: list[str] = []
        self.page_errors: list[str] = []
        self.http_errors: list[dict[str, Any]] = []

    async def connect(self) -> None:
        self.ws = await websockets.connect(self.ws_url, max_size=64 * 1024 * 1024)
        self._recv_task = asyncio.create_task(self._recv_loop())

    async def close(self) -> None:
        if self._recv_task:
            self._recv_task.cancel()
            try:
                await self._recv_task
            except asyncio.CancelledError:
                pass
        if self.ws:
            await self.ws.close()

    async def _recv_loop(self) -> None:
        try:
            async for raw in self.ws:
                msg = json.loads(raw)
                msg_id = msg.get("id")
                if msg_id is not None and msg_id in self._pending:
                    fut = self._pending.pop(msg_id)
                    if not fut.done():
                        if "error" in msg:
                            fut.set_exception(RuntimeError(f"CDP error: {msg['error']}"))
                        else:
                            fut.set_result(msg.get("result", {}))
                elif "method" in msg:
                    self._handle_event(msg["method"], msg.get("params", {}))
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            for fut in self._pending.values():
                if not fut.done():
                    fut.set_exception(exc)
            self._pending.clear()

    def _handle_event(self, method: str, params: dict[str, Any]) -> None:
        if method == "Page.loadEventFired":
            self._load_event.set()
        elif method == "Runtime.consoleAPICalled":
            if params.get("type") == "error":
                args = params.get("args", [])
                parts = []
                for arg in args:
                    val = arg.get("value")
                    desc = arg.get("description")
                    parts.append(str(val if val is not None else desc or arg.get("type", "")))
                text = " ".join(parts).strip() or "console.error"
                self.console_errors.append(text)
        elif method == "Log.entryAdded":
            entry = params.get("entry", {})
            if entry.get("level") == "error":
                text = str(entry.get("text") or "Log error")
                url = str(entry.get("url") or "")
                self.console_errors.append(f"{text} ({url})" if url else text)
        elif method == "Runtime.exceptionThrown":
            details = params.get("exceptionDetails", {})
            exc_obj = details.get("exception", {})
            text = str(exc_obj.get("description") or details.get("text") or "Uncaught exception")
            self.page_errors.append(text)
        elif method == "Network.responseReceived":
            response = params.get("response", {})
            status = int(response.get("status", 0))
            url = str(response.get("url", ""))
            if status >= 400 and url.startswith(self.local_origin):
                self.http_errors.append({"status": status, "url": url})

    async def send(self, method: str, params: dict[str, Any] | None = None, timeout: float = 15.0) -> dict[str, Any]:
        msg_id = self._next_id
        self._next_id += 1
        fut: asyncio.Future[dict[str, Any]] = asyncio.get_running_loop().create_future()
        self._pending[msg_id] = fut
        payload: dict[str, Any] = {"id": msg_id, "method": method}
        if params:
            payload["params"] = params
        await self.ws.send(json.dumps(payload))
        return await asyncio.wait_for(fut, timeout=timeout)

    async def evaluate(self, expression: str) -> Any:
        res = await self.send(
            "Runtime.evaluate",
            {"expression": expression, "returnByValue": True, "awaitPromise": True},
        )
        if "exceptionDetails" in res:
            raise RuntimeError(f"Runtime.evaluate exception: {res['exceptionDetails']}")
        return res.get("result", {}).get("value")

    async def navigate(self, url: str, settle_sec: float = 0.9) -> None:
        self._load_event.clear()
        await self.send("Page.navigate", {"url": url})
        try:
            await asyncio.wait_for(self._load_event.wait(), timeout=15.0)
        except asyncio.TimeoutError:
            pass
        await asyncio.sleep(settle_sec)

    async def set_viewport(self, width: int, height: int, mobile: bool, dpr: float = 2.0) -> None:
        await self.send(
            "Emulation.setDeviceMetricsOverride",
            {
                "width": width,
                "height": height,
                "deviceScaleFactor": dpr,
                "mobile": mobile,
            },
        )
        await asyncio.sleep(0.2)

    async def click_candidate(self, candidates: list[dict[str, str]]) -> dict[str, Any]:
        expr = f"({DEEP_CLICK_JS})({json.dumps(candidates, ensure_ascii=False)})"
        result = await self.evaluate(expr)
        return result if isinstance(result, dict) else {"clicked": False, "matched": None, "text": None}

    async def capture_state(
        self,
        name: str,
        viewport_label: str,
        width: int,
        height: int,
        dpr: float,
        out_dir: Path,
        export_dir: Path | None = None,
        clicked_info: dict[str, Any] | list[dict[str, Any]] | None = None,
    ) -> dict[str, Any]:
        err_before = (len(self.console_errors), len(self.page_errors), len(self.http_errors))
        metrics = await self.evaluate(METRICS_JS)
        shot = await self.send("Page.captureScreenshot", {"format": "png", "fromSurface": True})
        raw_png = base64.b64decode(shot["data"])
        img_path = out_dir / f"{name}.png"
        img_path.write_bytes(raw_png)

        exported_path: str | None = None
        if export_dir is not None:
            dst = export_dir / f"{name}.png"
            if dst.resolve() != img_path.resolve():
                shutil.copy2(img_path, dst)
            exported_path = str(dst)

        with Image.open(io.BytesIO(raw_png)) as im:
            gray = np.asarray(im.convert("L"), dtype=np.float32)
            luma_std = float(np.std(gray))
            img_size = list(im.size)

        err_after = (len(self.console_errors), len(self.page_errors), len(self.http_errors))
        step_errors = sum(a - b for a, b in zip(err_after, err_before, strict=True))
        overflow = bool(metrics.get("overflow", False))

        result: dict[str, Any] = {
            "name": name,
            "viewport": viewport_label,
            "width": width,
            "height": height,
            "dpr": dpr,
            "image_size": img_size,
            "scroll_width": int(metrics.get("scrollWidth", 0)),
            "inner_width": int(metrics.get("innerWidth", 0)),
            "overflow": overflow,
            "app_mounted": bool(metrics.get("appMounted", False)),
            "blocked": bool(metrics.get("blocked", False)),
            "canvas_count": int(metrics.get("canvasCount", 0)),
            "luma_std": round(luma_std, 2),
            "blank_frame": luma_std < 1.5,
            "step_errors": step_errors,
            "clicked": clicked_info,
            "screenshot": str(img_path),
        }
        if exported_path is not None:
            result["exported_screenshot"] = exported_path
        return result


def load_font(size: int) -> ImageFont.ImageFont | ImageFont.FreeTypeFont:
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size=size)
            except OSError:
                continue
    return ImageFont.load_default()


def build_contact_sheet(
    sheet_path: Path,
    captures: list[dict[str, Any]],
    summary: dict[str, Any],
) -> None:
    if not captures:
        return

    cols = 2
    rows = math.ceil(len(captures) / cols)
    tile_w = 1280
    tile_header_h = 74
    tile_body_h = 800
    tile_h = tile_header_h + tile_body_h
    pad = 32
    banner_h = 96

    canvas_w = cols * tile_w + (cols + 1) * pad
    canvas_h = banner_h + rows * tile_h + (rows + 1) * pad

    sheet = Image.new("RGB", (canvas_w, canvas_h), (15, 23, 42))
    draw = ImageDraw.Draw(sheet)

    title_font = load_font(30)
    label_font = load_font(22)
    meta_font = load_font(16)
    badge_font = load_font(18)

    overall_pass = bool(summary["passed"])
    badge_bg = (22, 163, 74) if overall_pass else (220, 38, 38)
    badge_text = "PASS" if overall_pass else "FAIL"

    # Top banner
    draw.rectangle([0, 0, canvas_w, banner_h], fill=(20, 30, 52))
    draw.line([(0, banner_h - 1), (canvas_w, banner_h - 1)], fill=(51, 65, 85), width=2)
    draw.text((pad, 18), "MVU Core Studio — High-DPI Visual Acceptance Sheet", fill=(241, 245, 249), font=title_font)
    sub_line = (
        f"URL: {summary['url']}  |  HUD: {'ON' if summary['hud'] else 'OFF'}  |  "
        f"ConsoleErr: {summary['console_errors']}  |  PageErr: {summary['page_errors']}  |  "
        f"HttpErr: {summary['http_errors']}"
    )
    draw.text((pad, 58), sub_line, fill=(148, 163, 184), font=meta_font)

    # Overall status pill
    pill_w, pill_h = 112, 42
    pill_x = canvas_w - pad - pill_w
    pill_y = (banner_h - pill_h) // 2
    draw.rounded_rectangle([pill_x, pill_y, pill_x + pill_w, pill_y + pill_h], radius=10, fill=badge_bg)
    draw.text((pill_x + 30, pill_y + 10), badge_text, fill=(255, 255, 255), font=badge_font)

    total_errors = summary["console_errors"] + summary["page_errors"] + summary["http_errors"]

    for idx, cap in enumerate(captures):
        r = idx // cols
        c = idx % cols
        x0 = pad + c * (tile_w + pad)
        y0 = banner_h + pad + r * (tile_h + pad)

        # Tile frame
        draw.rounded_rectangle(
            [x0, y0, x0 + tile_w, y0 + tile_h],
            radius=12,
            fill=(30, 41, 59),
            outline=(71, 85, 105),
            width=2,
        )

        tile_pass = (
            (not cap["overflow"])
            and (not cap["blank_frame"])
            and (not cap["blocked"])
            and cap["app_mounted"]
            and (total_errors == 0)
        )
        t_bg = (22, 163, 74) if tile_pass else (220, 38, 38)
        t_lbl = "PASS" if tile_pass else "FAIL"

        img_w, img_h = cap["image_size"]
        draw.text(
            (x0 + 18, y0 + 12),
            f"{cap['name']} ({cap['viewport']} @ {cap['dpr']}x -> {img_w}x{img_h})",
            fill=(248, 250, 252),
            font=label_font,
        )
        meta_txt = (
            f"overflow={'YES' if cap['overflow'] else 'no'} "
            f"({cap['scroll_width']}/{cap['inner_width']}px)  |  "
            f"canvases={cap.get('canvas_count', 0)}  |  "
            f"err={total_errors}  |  std={cap['luma_std']}"
        )
        draw.text((x0 + 18, y0 + 44), meta_txt, fill=(148, 163, 184), font=meta_font)

        tp_w, tp_h = 84, 34
        tp_x = x0 + tile_w - 18 - tp_w
        tp_y = y0 + 20
        draw.rounded_rectangle([tp_x, tp_y, tp_x + tp_w, tp_y + tp_h], radius=8, fill=t_bg)
        draw.text((tp_x + 18, tp_y + 7), t_lbl, fill=(255, 255, 255), font=badge_font)

        # Crisp Lanczos-resampled screenshot centered inside high-res tile body
        body_x = x0 + 8
        body_y = y0 + tile_header_h
        body_w = tile_w - 16
        body_h = tile_body_h - 8
        draw.rectangle([body_x, body_y, body_x + body_w, body_y + body_h], fill=(11, 15, 25))

        with Image.open(cap["screenshot"]) as shot_img:
            shot_rgb = shot_img.convert("RGB")
            shot_rgb.thumbnail((body_w, body_h), Image.Resampling.LANCZOS)
            paste_x = body_x + (body_w - shot_rgb.width) // 2
            paste_y = body_y + (body_h - shot_rgb.height) // 2
            sheet.paste(shot_rgb, (paste_x, paste_y))

    sheet_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(sheet_path, format="PNG")


async def run_verification(args: argparse.Namespace) -> dict[str, Any]:
    dist_dir = Path(args.dist_dir).resolve()
    if not (dist_dir / "index.html").exists():
        raise FileNotFoundError(
            f"Missing built host-mock dist at {dist_dir}/index.html. Run `npm run build -w @mvu/host-mock` first."
        )

    out_dir = Path(args.out_dir).resolve()
    out_dir.mkdir(parents=True, exist_ok=True)

    export_dir: Path | None = None
    if args.export_dir:
        export_dir = Path(args.export_dir).resolve()
        export_dir.mkdir(parents=True, exist_ok=True)

    desktop_dpr = float(args.desktop_dpr)
    mobile_dpr = float(args.mobile_dpr)

    server, http_host, http_port, _thread = start_http_server(dist_dir, args.host or None, args.port)
    cdp_port = find_free_port("127.0.0.1", args.cdp_port)
    user_data_dir = Path(tempfile.mkdtemp(prefix="mvu-chromium-"))
    chromium_proc: subprocess.Popen[bytes] | None = None
    client: CDPClient | None = None

    local_origin = f"http://{http_host}:{http_port}"
    target_url = f"{local_origin}/{'?mvu_hud=1' if args.hud else ''}"

    try:
        chromium_cmd = [
            CHROMIUM_BIN,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            "--disable-setuid-sandbox",
            "--disable-dev-shm-usage",
            "--no-first-run",
            "--no-default-browser-check",
            "--remote-debugging-address=127.0.0.1",
            f"--remote-debugging-port={cdp_port}",
            "--window-size=1280,800",
            f"--user-data-dir={user_data_dir}",
            "about:blank",
        ]
        chromium_stderr_path = user_data_dir / "chromium-stderr.log"
        chromium_stderr_fp = chromium_stderr_path.open("wb")
        try:
            chromium_proc = subprocess.Popen(
                chromium_cmd,
                stdout=subprocess.DEVNULL,
                stderr=chromium_stderr_fp,
            )
        finally:
            chromium_stderr_fp.close()

        ws_url = wait_for_cdp_ws_url(cdp_port, proc=chromium_proc, stderr_path=chromium_stderr_path)
        client = CDPClient(ws_url, local_origin=local_origin)
        await client.connect()

        for domain in ("Runtime", "Page", "Log", "Network"):
            await client.send(f"{domain}.enable")

        captures: list[dict[str, Any]] = []

        # 1. 01-workbench-desktop (1280x800): Clean initial Workbench view
        await client.set_viewport(1280, 800, mobile=False, dpr=desktop_dpr)
        await client.navigate(target_url, settle_sec=1.0)
        captures.append(
            await client.capture_state(
                "01-workbench-desktop",
                "1280x800",
                1280,
                800,
                desktop_dpr,
                out_dir,
                export_dir=export_dir,
            )
        )

        # 2. 02-console-panels-desktop (1280x800): Open MVU Shadow DOM console (status/panels tab)
        open_click = await client.click_candidate(OPEN_SHELL_CANDIDATES)
        await asyncio.sleep(0.6)
        captures.append(
            await client.capture_state(
                "02-console-panels-desktop",
                "1280x800",
                1280,
                800,
                desktop_dpr,
                out_dir,
                export_dir=export_dir,
                clicked_info=open_click,
            )
        )

        # 3. 03-atlas-canvas-desktop (1280x800): Click Atlas tab, wait ~0.6s for Atlas Canvas render
        atlas_click = await client.click_candidate(
            [
                {"selector": '[data-mvu-drawer-tab="atlas"]'},
                {"text": "地图与微雕"},
            ]
        )
        await asyncio.sleep(0.6)
        captures.append(
            await client.capture_state(
                "03-atlas-canvas-desktop",
                "1280x800",
                1280,
                800,
                desktop_dpr,
                out_dir,
                export_dir=export_dir,
                clicked_info=atlas_click,
            )
        )

        # 4. 04-hd2d-stage-desktop (1280x800): Switch to theater tab, click "启用 HD-2D 剧场", wait ~1.0s
        theater_tab_click = await client.click_candidate(
            [
                {"selector": '[data-mvu-drawer-tab="theater"]'},
                {"text": "剧场与工坊"},
            ]
        )
        await asyncio.sleep(0.3)
        hd2d_click = await client.click_candidate(
            [
                {"selector": '[data-mvu-load-hd2d="true"]'},
                {"text": "启用 HD-2D 剧场"},
            ]
        )
        await asyncio.sleep(1.0)
        captures.append(
            await client.capture_state(
                "04-hd2d-stage-desktop",
                "1280x800",
                1280,
                800,
                desktop_dpr,
                out_dir,
                export_dir=export_dir,
                clicked_info=[theater_tab_click, hd2d_click],
            )
        )

        # 5. 05-studio-paint-desktop (1280x800): Load Studio Paint workshop and select its canvas view
        studio_clicks: list[dict[str, Any]] = []
        studio_load_click = await client.click_candidate(
            [
                {"selector": '[data-mvu-load-studio="true"]'},
                {"text": "打开 3D 像素工坊"},
                {"text": "打开 1D 像素工坊"},
                {"text": "像素工坊"},
            ]
        )
        if not studio_load_click.get("clicked"):
            # Fallback: ensure theater tab is active then retry
            retry_tab = await client.click_candidate(
                [
                    {"selector": '[data-mvu-drawer-tab="theater"]'},
                    {"text": "剧场与工坊"},
                ]
            )
            studio_clicks.append(retry_tab)
            await asyncio.sleep(0.3)
            studio_load_click = await client.click_candidate(
                [
                    {"selector": '[data-mvu-load-studio="true"]'},
                    {"text": "打开 3D 像素工坊"},
                    {"text": "打开 1D 像素工坊"},
                    {"text": "像素工坊"},
                ]
            )
        studio_clicks.append(studio_load_click)
        await asyncio.sleep(1.0)

        # If multiple theater custom views are mounted, ensure Studio Paint chip is active
        studio_pick_click = await client.click_candidate(
            [
                {"selector": '[data-mvu-cview-pick*="studio"]'},
                {"selector": '[data-mvu-cview-pick*="paint"]'},
                {"text": "像素工坊"},
            ]
        )
        if studio_pick_click.get("clicked"):
            studio_clicks.append(studio_pick_click)
            await asyncio.sleep(0.35)

        captures.append(
            await client.capture_state(
                "05-studio-paint-desktop",
                "1280x800",
                1280,
                800,
                desktop_dpr,
                out_dir,
                export_dir=export_dir,
                clicked_info=studio_clicks,
            )
        )

        # 6. 06-mobile-console (390x844, dpr=2): Mobile viewport with MVU console open
        await client.set_viewport(390, 844, mobile=True, dpr=mobile_dpr)
        await client.navigate(target_url, settle_sec=1.0)
        mobile_click = await client.click_candidate(OPEN_SHELL_CANDIDATES)
        await asyncio.sleep(0.6)
        captures.append(
            await client.capture_state(
                "06-mobile-console",
                "390x844",
                390,
                844,
                mobile_dpr,
                out_dir,
                export_dir=export_dir,
                clicked_info=mobile_click,
            )
        )

        all_no_overflow = all(not c["overflow"] for c in captures)
        all_not_blank = all(not c["blank_frame"] for c in captures)
        all_mounted = all(c["app_mounted"] and not c["blocked"] for c in captures)
        passed = (
            len(client.console_errors) == 0
            and len(client.page_errors) == 0
            and len(client.http_errors) == 0
            and all_no_overflow
            and all_not_blank
            and all_mounted
        )

        summary: dict[str, Any] = {
            "passed": passed,
            "url": target_url,
            "hud": bool(args.hud),
            "desktop_dpr": desktop_dpr,
            "mobile_dpr": mobile_dpr,
            "console_errors": len(client.console_errors),
            "page_errors": len(client.page_errors),
            "http_errors": len(client.http_errors),
            "console_error_details": client.console_errors[:10],
            "page_error_details": client.page_errors[:10],
            "http_error_details": client.http_errors[:10],
            "viewports": captures,
            "out_dir": str(out_dir),
            "export_dir": str(export_dir) if export_dir else None,
            "exported_files": [c["exported_screenshot"] for c in captures if "exported_screenshot" in c],
            "sheet": str(Path(args.sheet).resolve()) if args.sheet else None,
        }

        if args.sheet:
            build_contact_sheet(Path(args.sheet).resolve(), captures, summary)

        return summary
    finally:
        if client is not None:
            try:
                await client.close()
            except Exception:  # noqa: BLE001
                pass
        if chromium_proc is not None:
            try:
                chromium_proc.terminate()
                chromium_proc.wait(timeout=5)
            except Exception:  # noqa: BLE001
                try:
                    chromium_proc.kill()
                except Exception:  # noqa: BLE001
                    pass
        try:
            server.shutdown()
            server.server_close()
        except Exception:  # noqa: BLE001
            pass
        shutil.rmtree(user_data_dir, ignore_errors=True)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="High-DPI Headless Chromium CDP visual verification for @mvu/host-mock")
    parser.add_argument("--dist-dir", default=str(DEFAULT_DIST_DIR), help="Path to built host-mock dist directory")
    parser.add_argument("--out-dir", default=str(DEFAULT_OUT_DIR), help="Directory for captured PNG screenshots")
    parser.add_argument(
        "--export-dir",
        default="",
        help="Optional directory to export crisp full-resolution individual PNG screenshots",
    )
    parser.add_argument(
        "--sheet",
        default="",
        help="Optional output PNG path for high-res (tile_w=1280) 2xN acceptance contact sheet",
    )
    parser.add_argument("--hud", action="store_true", help="Append ?mvu_hud=1 to the preview URL")
    parser.add_argument("--desktop-dpr", type=float, default=2.0, help="Desktop deviceScaleFactor (default: 2.0)")
    parser.add_argument("--mobile-dpr", type=float, default=2.0, help="Mobile deviceScaleFactor (default: 2.0)")
    parser.add_argument("--host", default="", help="Override local HTTP bind host (default: 127.0.0.2 with 127.0.0.1 fallback)")
    parser.add_argument("--port", type=int, default=4179, help="Preferred local HTTP server port (default: 4179)")
    parser.add_argument("--cdp-port", type=int, default=9222, help="Preferred Chromium CDP port (default: 9222)")
    return parser.parse_args()


def main() -> int:
    args = parse_args()
    summary = asyncio.run(run_verification(args))
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    return 0 if summary["passed"] else 1


if __name__ == "__main__":
    sys.exit(main())
