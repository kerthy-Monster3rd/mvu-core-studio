import fs from "node:fs";
import path from "node:path";
import ts from "typescript";

const distDir = path.resolve("packages/host-st/dist");
const manifestPath = path.join(distDir, "manifest.json");

if (!fs.existsSync(manifestPath)) {
  throw new Error("Missing packages/host-st/dist/manifest.json");
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const entryName = String(manifest.js || "").trim();
if (!entryName) {
  throw new Error("manifest.json missing required 'js' entry field");
}
if (entryName.includes("/") || entryName.includes("..")) {
  throw new Error(`manifest.json 'js' must be a flat root filename, got: ${entryName}`);
}
if (manifest.css) {
  throw new Error(
    `host-st styles must be injected into ShadowRoot; manifest.json must not declare 'css': ${manifest.css}`
  );
}

const entryPath = path.join(distDir, entryName);
if (!fs.existsSync(entryPath)) {
  throw new Error(`Missing bundle entry referenced by manifest.json: ${entryName}`);
}

const code = fs.readFileSync(entryPath, "utf8");
if (code.trim().length === 0) {
  throw new Error(`${entryName} is empty`);
}

const scanProcessEnv = (label, sourceCode) => {
  const sf = ts.createSourceFile(label, sourceCode, ts.ScriptTarget.ES2022, true, ts.ScriptKind.JS);
  const hits = [];
  const isProcessExpr = expr =>
    (ts.isIdentifier(expr) && expr.text === "process") ||
    (ts.isPropertyAccessExpression(expr) && expr.name.text === "process");

  const walk = node => {
    if (
      ts.isPropertyAccessExpression(node) &&
      isProcessExpr(node.expression) &&
      node.name.text === "env"
    ) {
      hits.push(node.getText(sf));
    } else if (
      ts.isElementAccessExpression(node) &&
      isProcessExpr(node.expression) &&
      ts.isStringLiteralLike(node.argumentExpression) &&
      node.argumentExpression.text === "env"
    ) {
      hits.push(node.getText(sf));
    }
    ts.forEachChild(node, walk);
  };
  walk(sf);
  return hits;
};

const entryHits = scanProcessEnv(entryName, code);
if (entryHits.length > 0) {
  throw new Error(
    `${entryName} still contains runtime process.env access (${entryHits.length} hit(s))`
  );
}

const entries = fs.readdirSync(distDir, { withFileTypes: true });
const allowedRootFiles = new Set(["manifest.json", entryName]);
const unexpected = [];
const chunkNames = [];

for (const e of entries) {
  if (e.isFile() && allowedRootFiles.has(e.name)) {
    continue;
  }
  if (e.isDirectory() && e.name === "chunks") {
    const chunksDir = path.join(distDir, "chunks");
    const chunkEntries = fs.readdirSync(chunksDir, { withFileTypes: true });
    for (const ce of chunkEntries) {
      if (!ce.isFile() || !ce.name.endsWith(".js") || ce.name.endsWith(".map")) {
        unexpected.push(`chunks/${ce.name}${ce.isDirectory() ? "/" : ""}`);
        continue;
      }
      const chunkCode = fs.readFileSync(path.join(chunksDir, ce.name), "utf8");
      if (chunkCode.trim().length === 0) {
        throw new Error(`chunks/${ce.name} is empty`);
      }
      const chunkHits = scanProcessEnv(`chunks/${ce.name}`, chunkCode);
      if (chunkHits.length > 0) {
        throw new Error(
          `chunks/${ce.name} still contains runtime process.env access (${chunkHits.length} hit(s))`
        );
      }
      chunkNames.push(`chunks/${ce.name}`);
    }
    continue;
  }
  unexpected.push(e.isDirectory() ? `${e.name}/` : e.name);
}

if (unexpected.length > 0) {
  throw new Error(
    `Unexpected file(s)/dir(s) in host-st dist (strict whitelist: manifest.json, ${entryName}, chunks/*.js): ${unexpected.join(", ")}`
  );
}

console.log(
  `[host-st-verify] PASS: entry=${entryName} (${(code.length / 1024).toFixed(1)} KB), chunks=${chunkNames.length}, files=${entries.map(e => e.name).join(", ")}`
);
