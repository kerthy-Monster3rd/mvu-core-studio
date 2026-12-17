import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = path.resolve(".");
const PACKAGES_DIR = path.join(ROOT, "packages");
const errors = [];

function report(filePath, line, rule, detail) {
  const rel = path.relative(ROOT, filePath).replace(/\\/g, "/");
  errors.push(`${rel}:${line} [${rule}] ${detail}`);
}

function getLine(sf, pos) {
  return sf.getLineAndCharacterOfPosition(pos).line + 1;
}

// 1. Check GEMINI.md hard size cap (<= 15 KB, aligned with _ai-ops standard)
const geminiPath = path.join(ROOT, "GEMINI.md");
if (fs.existsSync(geminiPath)) {
  const bytes = fs.statSync(geminiPath).size;
  if (bytes > 15 * 1024) {
    report(
      geminiPath,
      1,
      "GEMINI_SIZE_LIMIT",
      `GEMINI.md is ${bytes} bytes (> 15360 bytes hard cap)`,
    );
  }
}

// Discover workspace packages
function resolvePackageMeta(filePath) {
  const rel = path.relative(PACKAGES_DIR, filePath).replace(/\\/g, "/");
  const parts = rel.split("/");
  if (parts[0] === "presets" && parts.length >= 2) {
    const presetDir = path.join(PACKAGES_DIR, "presets", parts[1]);
    return {
      pkgName: `@mvu/preset-${parts[1]}`,
      pkgRoot: presetDir,
      layer: "preset",
      isNonDom: false,
    };
  }
  if (parts[0] === "importers" && parts.length >= 2) {
    const impDir = path.join(PACKAGES_DIR, "importers", parts[1]);
    return {
      pkgName: `@mvu/importer-${parts[1]}`,
      pkgRoot: impDir,
      layer: "importer",
      isNonDom: true,
    };
  }
  if (parts[0] === "plugins" && parts.length >= 2) {
    const pluginDir = path.join(PACKAGES_DIR, "plugins", parts[1]);
    return {
      pkgName: `@mvu/plugin-${parts[1]}`,
      pkgRoot: pluginDir,
      layer: "plugin",
      isNonDom: true,
    };
  }
  if (parts[0] === "views" && parts.length >= 2) {
    const viewDir = path.join(PACKAGES_DIR, "views", parts[1]);
    let pkgName = `@mvu/view-${parts[1]}`;
    const pkgJsonPath = path.join(viewDir, "package.json");
    try {
      if (fs.existsSync(pkgJsonPath)) {
        const parsed = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8"));
        if (typeof parsed?.name === "string" && parsed.name.startsWith("@mvu/")) {
          pkgName = parsed.name;
        }
      }
    } catch {
      // Fallback to directory-derived package name
    }
    return {
      pkgName,
      pkgRoot: viewDir,
      layer: "view",
      isNonDom: false,
    };
  }
  if (parts[0] === "visual" && parts.length >= 2) {
    const visualDir = path.join(PACKAGES_DIR, "visual", parts[1]);
    let pkgName = `@mvu/${parts[1]}`;
    const pkgJsonPath = path.join(visualDir, "package.json");
    try {
      if (fs.existsSync(pkgJsonPath)) {
        const parsed = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8"));
        if (typeof parsed?.name === "string" && parsed.name.startsWith("@mvu/")) {
          pkgName = parsed.name;
        }
      }
    } catch {
      // Fallback to directory-derived package name
    }
    const isPixelCore = parts[1] === "pixel-core";
    return {
      pkgName,
      pkgRoot: visualDir,
      layer: isPixelCore ? "pixel-core" : "visual-dom",
      isNonDom: isPixelCore,
    };
  }
  const top = parts[0];
  const pkgRoot = path.join(PACKAGES_DIR, top);
  const nonDomSet = new Set(["protocol", "kernel", "subapi"]);
  return {
    pkgName: `@mvu/${top}`,
    pkgRoot,
    layer: top,
    isNonDom: nonDomSet.has(top),
  };
}

function isAllowedWorkspaceImport(meta, targetPkg) {
  if (targetPkg === meta.pkgName) return true;
  switch (meta.layer) {
    case "protocol":
      return false;
    case "kernel":
    case "subapi":
    case "plugin":
    case "importer":
    case "pixel-core":
      return targetPkg === "@mvu/protocol";
    case "ui":
    case "view":
    case "visual-dom":
      return (
        targetPkg === "@mvu/protocol" ||
        targetPkg === "@mvu/kernel" ||
        targetPkg === "@mvu/subapi" ||
        targetPkg === "@mvu/pixel-core"
      );
    case "host-mock":
      return targetPkg !== "@mvu/host-st";
    case "preset":
      return (
        targetPkg === "@mvu/protocol" ||
        targetPkg === "@mvu/ui" ||
        targetPkg.startsWith("@mvu/plugin-") ||
        targetPkg.startsWith("@mvu/view-")
      );
    case "host-st":
      return targetPkg !== "@mvu/host-mock";
    default:
      return false;
  }
}

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === ".tsc-out") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, out);
    } else {
      out.push(full);
    }
  }
  return out;
}

const SUPPRESSION_RE =
  /@(ts-ignore|ts-expect-error|ts-nocheck)\b|(eslint-disable|biome-ignore|oxlint-disable)\b/i;
const REM_UNIT_RE = /(?<![a-zA-Z0-9_-])(?:\d+\.\d+|\d+|\.\d+)rem\b/i;

const FORBIDDEN_NON_DOM_GLOBALS = new Set([
  "window",
  "document",
  "navigator",
  "location",
  "localStorage",
  "sessionStorage",
  "indexedDB",
  "HTMLElement",
  "ShadowRoot",
  "Element",
  "Node",
  "CustomEvent",
  "MutationObserver",
  "ResizeObserver",
  "IntersectionObserver",
  "requestAnimationFrame",
  "cancelAnimationFrame",
  "setTimeout",
  "clearTimeout",
  "setInterval",
  "clearInterval",
  "TextEncoder",
  "TextDecoder",
  "AbortController",
  "AbortSignal",
  "fetch",
  "XMLHttpRequest",
  "WebSocket",
  "crypto",
  "process",
  "Buffer",
  "global",
  "require",
  "__dirname",
  "__filename",
]);

const NODE_BUILTINS = new Set([
  "assert",
  "buffer",
  "child_process",
  "cluster",
  "crypto",
  "dgram",
  "dns",
  "events",
  "fs",
  "http",
  "http2",
  "https",
  "inspector",
  "module",
  "net",
  "os",
  "path",
  "perf_hooks",
  "process",
  "querystring",
  "readline",
  "stream",
  "string_decoder",
  "timers",
  "tls",
  "tty",
  "url",
  "util",
  "v8",
  "vm",
  "worker_threads",
  "zlib",
]);

const ST_GLOBALS = new Set([
  "SillyTavern",
  "extension_settings",
  "extension_prompts",
  "setExtensionPrompt",
  "saveSettingsDebounced",
  "saveChatConditional",
  "generateQuietPrompt",
  "ConnectionManagerRequestService",
  "eventSource",
  "event_types",
  "substituteParams",
  "getRequestHeaders",
  "slashCommandParser",
]);

const FORBIDDEN_XSS_PROPS = new Set([
  "innerHTML",
  "outerHTML",
  "insertAdjacentHTML",
  "dangerouslySetInnerHTML",
]);

function unwrapParens(node) {
  let cur = node;
  while (ts.isParenthesizedExpression(cur)) {
    cur = cur.expression;
  }
  return cur;
}

function isPropertyOrDeclarationName(node) {
  const parent = node.parent;
  if (!parent) return false;
  if (ts.isPropertyAccessExpression(parent) && parent.name === node) return true;
  if (ts.isPropertyAssignment(parent) && parent.name === node) return true;
  if (ts.isPropertySignature(parent) && parent.name === node) return true;
  if (ts.isPropertyDeclaration(parent) && parent.name === node) return true;
  if (ts.isMethodDeclaration(parent) && parent.name === node) return true;
  if (ts.isMethodSignature(parent) && parent.name === node) return true;
  if (ts.isGetAccessorDeclaration(parent) && parent.name === node) return true;
  if (ts.isSetAccessorDeclaration(parent) && parent.name === node) return true;
  if (ts.isEnumMember(parent) && parent.name === node) return true;
  if (ts.isBindingElement(parent) && parent.propertyName === node) return true;
  if (ts.isImportSpecifier(parent) && parent.propertyName === node) return true;
  if (ts.isExportSpecifier(parent)) return true;
  if (ts.isLabeledStatement(parent) && parent.label === node) return true;
  if (ts.isJsxAttribute(parent) && parent.name === node) return true;
  return false;
}

function isTypePosition(node) {
  let cur = node;
  while (cur?.parent) {
    const p = cur.parent;
    if (
      ts.isTypeReferenceNode(p) ||
      ts.isInterfaceDeclaration(p) ||
      ts.isTypeAliasDeclaration(p) ||
      ts.isTypeParameterDeclaration(p) ||
      ts.isTypeQueryNode(p)
    ) {
      return true;
    }
    cur = p;
  }
  return false;
}

function checkComments(filePath, content, sf) {
  const scanner = ts.createScanner(
    ts.ScriptTarget.ES2022,
    false,
    ts.LanguageVariant.Standard,
    content,
  );
  let token = scanner.scan();
  while (token !== ts.SyntaxKind.EndOfFileToken) {
    if (
      token === ts.SyntaxKind.SingleLineCommentTrivia ||
      token === ts.SyntaxKind.MultiLineCommentTrivia
    ) {
      const text = scanner.getTokenText();
      if (SUPPRESSION_RE.test(text)) {
        report(
          filePath,
          getLine(sf, scanner.getTokenPos()),
          "NO_SUPPRESSION_COMMENT",
          `Forbidden suppression comment: ${text.trim().slice(0, 80)}`,
        );
      }
    }
    token = scanner.scan();
  }
}

function checkCssFile(filePath, meta) {
  if (meta.layer !== "ui" && meta.layer !== "view" && meta.layer !== "visual-dom") return;
  const raw = fs.readFileSync(filePath, "utf8");
  const stripped = raw.replace(/\/\*[\s\S]*?\*\//g, (match) => match.replace(/[^\n]/g, " "));
  const lines = stripped.split("\n");
  lines.forEach((lineText, idx) => {
    if (REM_UNIT_RE.test(lineText)) {
      report(
        filePath,
        idx + 1,
        "NO_REM_IN_UI",
        `Forbidden 'rem' unit in Shadow DOM stylesheet: ${lineText.trim()}`,
      );
    }
  });
}

function checkImportSpecifier(filePath, sf, specNode, meta, isTestFile) {
  const spec = specNode.text;
  const line = getLine(sf, specNode.getStart(sf));

  // Deep workspace subpath import: @mvu/<pkg>/...
  if (/^@mvu\/[^/]+\/.+/.test(spec)) {
    report(
      filePath,
      line,
      "NO_DEEP_WORKSPACE_IMPORT",
      `Deep workspace subpath import forbidden: '${spec}'`,
    );
    return;
  }

  // Workspace package matrix
  if (spec.startsWith("@mvu/")) {
    if (!isAllowedWorkspaceImport(meta, spec)) {
      report(
        filePath,
        line,
        "STAR_DEPENDENCY_VIOLATION",
        `Package '${meta.pkgName}' is not allowed to import '${spec}'`,
      );
    }
    return;
  }

  // Relative import crossing package boundary
  if (spec.startsWith(".")) {
    const resolved = path.resolve(path.dirname(filePath), spec);
    const pkgSrc = path.join(meta.pkgRoot, "src");
    const relToSrc = path.relative(pkgSrc, resolved);
    if (relToSrc.startsWith("..") || path.isAbsolute(relToSrc)) {
      report(
        filePath,
        line,
        "NO_CROSS_PACKAGE_RELATIVE_IMPORT",
        `Relative import escapes package src boundary: '${spec}'`,
      );
    }
    return;
  }

  // Node builtins forbidden in non-DOM production files
  if (meta.isNonDom && !isTestFile) {
    if (spec.startsWith("node:") || NODE_BUILTINS.has(spec)) {
      report(
        filePath,
        line,
        "NO_NODE_IN_NON_DOM_PKG",
        `Non-DOM package '${meta.pkgName}' cannot import Node builtin '${spec}'`,
      );
    }
  }
}

function checkTsFile(filePath, meta) {
  const relToPkg = path.relative(meta.pkgRoot, filePath).replace(/\\/g, "/");
  if (!relToPkg.startsWith("src/")) return;

  const isTestFile = /\.test\.tsx?$/.test(filePath);
  const content = fs.readFileSync(filePath, "utf8");
  const scriptKind = filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(filePath, content, ts.ScriptTarget.ES2022, true, scriptKind);

  checkComments(filePath, content, sf);

  // Track local variable names initialized/typed explicitly as `unknown` to catch split-line unknown casts
  const unknownVars = new Set();

  const walk = (node) => {
    // 1. Explicit `any` anywhere
    if (node.kind === ts.SyntaxKind.AnyKeyword) {
      report(filePath, getLine(sf, node.getStart(sf)), "NO_ANY", "Explicit 'any' is forbidden");
    }

    // 2. Track local unknown intermediates for split-line `as unknown as` detection
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
      const hasUnknownType = node.type && node.type.kind === ts.SyntaxKind.UnknownKeyword;
      const hasAsUnknownInit =
        node.initializer &&
        ((ts.isAsExpression(unwrapParens(node.initializer)) &&
          unwrapParens(node.initializer).type.kind === ts.SyntaxKind.UnknownKeyword) ||
          (ts.isTypeAssertionExpression(unwrapParens(node.initializer)) &&
            unwrapParens(node.initializer).type.kind === ts.SyntaxKind.UnknownKeyword));
      if (hasUnknownType || hasAsUnknownInit) {
        unknownVars.add(node.name.text);
      }
    }

    // 3. `as unknown as T` (single-line, multiline, parenthesized, or split-line local var)
    if (ts.isAsExpression(node) || ts.isTypeAssertionExpression(node)) {
      const inner = unwrapParens(node.expression);
      const isInnerUnknownCast =
        (ts.isAsExpression(inner) || ts.isTypeAssertionExpression(inner)) &&
        inner.type.kind === ts.SyntaxKind.UnknownKeyword;
      const isSplitUnknownCast =
        ts.isIdentifier(inner) &&
        unknownVars.has(inner.text) &&
        node.type.kind !== ts.SyntaxKind.UnknownKeyword;
      if (isInnerUnknownCast || isSplitUnknownCast) {
        report(
          filePath,
          getLine(sf, node.getStart(sf)),
          "NO_UNKNOWN_DOUBLE_CAST",
          "Double cast through 'unknown' ('as unknown as' or split-line equivalent) is forbidden",
        );
      }
    }

    // 4. Static imports & re-exports
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      checkImportSpecifier(filePath, sf, node.moduleSpecifier, meta, isTestFile);
    }

    // 5. Dynamic import(...) and require(...)
    if (ts.isCallExpression(node)) {
      if (
        node.expression.kind === ts.SyntaxKind.ImportKeyword &&
        node.arguments.length >= 1 &&
        ts.isStringLiteral(node.arguments[0])
      ) {
        checkImportSpecifier(filePath, sf, node.arguments[0], meta, isTestFile);
      }
      if (
        ts.isIdentifier(node.expression) &&
        node.expression.text === "require" &&
        node.arguments.length >= 1 &&
        ts.isStringLiteral(node.arguments[0])
      ) {
        checkImportSpecifier(filePath, sf, node.arguments[0], meta, isTestFile);
      }

      // eval(...) / Function(...)
      if (ts.isIdentifier(node.expression)) {
        if (node.expression.text === "eval" || node.expression.text === "Function") {
          report(
            filePath,
            getLine(sf, node.getStart(sf)),
            "NO_DYNAMIC_EXEC",
            `Forbidden dynamic code execution: ${node.expression.text}()`,
          );
        }
      }

      // document.write / document.writeln / jQuery .html(...)
      if (ts.isPropertyAccessExpression(node.expression)) {
        const propName = node.expression.name.text;
        if (
          (propName === "write" || propName === "writeln") &&
          ts.isIdentifier(node.expression.expression) &&
          node.expression.expression.text === "document"
        ) {
          report(
            filePath,
            getLine(sf, node.getStart(sf)),
            "NO_XSS_API",
            `Forbidden DOM write API: document.${propName}()`,
          );
        }
        if (propName === "html") {
          report(
            filePath,
            getLine(sf, node.getStart(sf)),
            "NO_XSS_API",
            "Forbidden jQuery-style .html() call",
          );
        }
      }
    }

    // 6. new Function(...) and 2-argument new URL(raw, base)
    if (ts.isNewExpression(node)) {
      const expr = node.expression;
      const isFunctionCtor =
        (ts.isIdentifier(expr) && expr.text === "Function") ||
        (ts.isPropertyAccessExpression(expr) && expr.name.text === "Function");
      if (isFunctionCtor) {
        report(
          filePath,
          getLine(sf, node.getStart(sf)),
          "NO_DYNAMIC_EXEC",
          "Forbidden 'new Function(...)'",
        );
      }

      const isUrlCtor =
        (ts.isIdentifier(expr) && expr.text === "URL") ||
        (ts.isPropertyAccessExpression(expr) && expr.name.text === "URL");
      if (isUrlCtor && node.arguments && node.arguments.length >= 2) {
        report(
          filePath,
          getLine(sf, node.getStart(sf)),
          "NO_TWO_ARG_URL",
          "new URL(raw) must be called with a single argument (base parameter is forbidden)",
        );
      }
    }

    // 7. Forbidden XSS properties / JSX attributes
    if (ts.isPropertyAccessExpression(node) && FORBIDDEN_XSS_PROPS.has(node.name.text)) {
      report(
        filePath,
        getLine(sf, node.name.getStart(sf)),
        "NO_XSS_API",
        `Forbidden XSS property access: .${node.name.text}`,
      );
    }
    if (
      ts.isElementAccessExpression(node) &&
      ts.isStringLiteralLike(node.argumentExpression) &&
      FORBIDDEN_XSS_PROPS.has(node.argumentExpression.text)
    ) {
      report(
        filePath,
        getLine(sf, node.argumentExpression.getStart(sf)),
        "NO_XSS_API",
        `Forbidden XSS bracket access: ['${node.argumentExpression.text}']`,
      );
    }
    if (
      ts.isJsxAttribute(node) &&
      ts.isIdentifier(node.name) &&
      FORBIDDEN_XSS_PROPS.has(node.name.text)
    ) {
      report(
        filePath,
        getLine(sf, node.name.getStart(sf)),
        "NO_XSS_API",
        `Forbidden JSX XSS attribute: ${node.name.text}`,
      );
    }

    // 8. Non-DOM globals & ST global isolation
    if (ts.isIdentifier(node) && !isPropertyOrDeclarationName(node)) {
      const name = node.text;
      // Non-DOM check (production files only)
      if (meta.isNonDom && !isTestFile && FORBIDDEN_NON_DOM_GLOBALS.has(name)) {
        const isParamOrLocalDecl =
          (ts.isParameter(node.parent) && node.parent.name === node) ||
          (ts.isVariableDeclaration(node.parent) && node.parent.name === node) ||
          (ts.isFunctionDeclaration(node.parent) && node.parent.name === node);
        if (!isParamOrLocalDecl) {
          report(
            filePath,
            getLine(sf, node.getStart(sf)),
            "NO_DOM_OR_NODE_GLOBAL",
            `Non-DOM package '${meta.pkgName}' references forbidden global '${name}'`,
          );
        }
      }

      // SillyTavern globals outside host-st
      if (meta.layer !== "host-st" && !isTypePosition(node) && ST_GLOBALS.has(name)) {
        const isLocalDecl =
          (ts.isParameter(node.parent) && node.parent.name === node) ||
          (ts.isVariableDeclaration(node.parent) && node.parent.name === node);
        if (!isLocalDecl) {
          report(
            filePath,
            getLine(sf, node.getStart(sf)),
            "NO_ST_GLOBAL_LEAK",
            `Only @mvu/host-st may reference SillyTavern global '${name}'`,
          );
        }
      }
    }

    // Also catch window.SillyTavern / globalThis.SillyTavern outside host-st
    if (
      meta.layer !== "host-st" &&
      ts.isPropertyAccessExpression(node) &&
      ST_GLOBALS.has(node.name.text)
    ) {
      report(
        filePath,
        getLine(sf, node.name.getStart(sf)),
        "NO_ST_GLOBAL_LEAK",
        `Only @mvu/host-st may access SillyTavern property '.${node.name.text}'`,
      );
    }

    // 9. Zero `rem` in packages/ui/src/ and packages/views/*/src/ string/template literals
    if (
      (meta.layer === "ui" || meta.layer === "view" || meta.layer === "visual-dom") &&
      !isTestFile &&
      (ts.isStringLiteral(node) ||
        ts.isNoSubstitutionTemplateLiteral(node) ||
        ts.isTemplateHead(node) ||
        ts.isTemplateMiddle(node) ||
        ts.isTemplateTail(node))
    ) {
      if (REM_UNIT_RE.test(node.text)) {
        report(
          filePath,
          getLine(sf, node.getStart(sf)),
          "NO_REM_IN_UI",
          `Forbidden 'rem' unit in UI inline/template style: ${JSON.stringify(node.text.slice(0, 60))}`,
        );
      }
    }

    ts.forEachChild(node, walk);
  };

  walk(sf);
}

const allFiles = walkFiles(PACKAGES_DIR);
let checkedTs = 0;
let checkedCss = 0;

for (const filePath of allFiles) {
  const meta = resolvePackageMeta(filePath);
  if (/\.tsx?$/.test(filePath) && !filePath.endsWith(".d.ts")) {
    checkTsFile(filePath, meta);
    checkedTs++;
  } else if (filePath.endsWith(".css")) {
    checkCssFile(filePath, meta);
    checkedCss++;
  }
}

// Phase 7: Core Zero-Domain-Leakage Gate (protocol / kernel / subapi)
const CORE_LEAKAGE_RE = /\b(masic|d20-combat|items-economy|SillyTavern)\b/i;
for (const coreDir of ["protocol", "kernel", "subapi"]) {
  const dirPath = path.join(PACKAGES_DIR, coreDir);
  for (const filePath of walkFiles(dirPath)) {
    if (!filePath.endsWith(".ts") && !filePath.endsWith(".tsx")) continue;
    if (filePath.includes(".test.") || filePath.includes("/fixtures/")) continue;
    const content = fs.readFileSync(filePath, "utf8");
    const lines = content.split(/\r?\n/);
    for (let idx = 0; idx < lines.length; idx++) {
      const m = CORE_LEAKAGE_RE.exec(lines[idx]);
      if (m) {
        report(
          filePath,
          idx + 1,
          "CORE_DOMAIN_LEAKAGE",
          `Core package '@mvu/${coreDir}' must not reference domain/host-specific token '${m[0]}'`,
        );
      }
    }
  }
}

// Phase 10: UI Zero-Domain/Host-Leakage Gate (packages/ui/src)
const uiSrcDir = path.join(PACKAGES_DIR, "ui", "src");
const UI_LEAKAGE_RE = /\b(masic|SillyTavern|TavernHelper)\b/i;
for (const filePath of walkFiles(uiSrcDir)) {
  if (!filePath.endsWith(".ts") && !filePath.endsWith(".tsx")) continue;
  if (filePath.includes(".test.")) continue;
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split(/\r?\n/);
  for (let idx = 0; idx < lines.length; idx++) {
    const m = UI_LEAKAGE_RE.exec(lines[idx]);
    if (m) {
      report(
        filePath,
        idx + 1,
        "UI_DOMAIN_LEAKAGE",
        `UI package '@mvu/ui' must not reference domain/host-specific token '${m[0]}'`,
      );
    }
  }
}

// Phase 7 & Phase 9: Host-ST Preset Assembly & Zero-Domain-Leakage Gate
const hostStDir = path.join(PACKAGES_DIR, "host-st", "src");
const DIRECT_PLUGIN_IMPORT_RE = /(?:from\s+|import\s*\(\s*)["'`](@mvu\/plugin-[^"'`]+)["'`]/g;
const HOST_ST_DOMAIN_LEAKAGE_RE =
  /\b(mvu-base|d20-combat|items-economy|syncAtlasToStBranchWorldbook|convertInitVarToDeltas|LOC_DOSSIER|CHAR_DOSSIER)\b|namespaces\.atlas\b/;
for (const filePath of walkFiles(hostStDir)) {
  if (!filePath.endsWith(".ts") && !filePath.endsWith(".tsx")) continue;
  if (filePath.includes(".test.")) continue;
  const content = fs.readFileSync(filePath, "utf8");
  const stripped = content
    .replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
    .replace(/\/\/[^\n]*/g, "");
  for (const m of stripped.matchAll(DIRECT_PLUGIN_IMPORT_RE)) {
    const lineNum = stripped.slice(0, m.index ?? 0).split("\n").length;
    report(
      filePath,
      lineNum,
      "HOST_ST_DIRECT_PLUGIN_IMPORT",
      `host-st must assemble business plugins via @mvu/preset-* instead of directly importing '${m[1]}'`,
    );
  }
  const lines = content.split(/\r?\n/);
  for (let idx = 0; idx < lines.length; idx++) {
    const leak = HOST_ST_DOMAIN_LEAKAGE_RE.exec(lines[idx]);
    if (leak) {
      report(
        filePath,
        idx + 1,
        "HOST_ST_DOMAIN_LEAKAGE",
        `host-st must remain domain-agnostic and delegate '${leak[0]}' to MvuRulepackPreset`,
      );
    }
  }
}

if (errors.length > 0) {
  console.error(`[check-boundaries] FAILED with ${errors.length} violation(s):`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `[check-boundaries] PASS: checked ${checkedTs} TS/TSX file(s) and ${checkedCss} CSS file(s), 0 violations.`,
);
