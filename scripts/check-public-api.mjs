import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(".");
const PACKAGES_DIR = path.join(ROOT, "packages");
const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const EXPORT_TEST_RE = /\bexport\b[^;]*\bfrom\s+["']([^"']*\.test(?:\.[^"']*)?)["']/g;
const FORBIDDEN_ANY_RE = /:\s*any\b|\bas\s+any\b/;

const violations = [];

function report(filePath, rule, detail) {
  const rel = path.relative(ROOT, filePath).replace(/\\/g, "/");
  violations.push(`${rel} [${rule}] ${detail}`);
}

function findPackageJsons(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === "dist" || entry.name === ".tsc-out") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      findPackageJsons(full, out);
    } else if (entry.name === "package.json") {
      out.push(full);
    }
  }
  return out;
}

function resolveExportTarget(pkgDir, exportEntry) {
  if (typeof exportEntry === "string") {
    const resolved = path.resolve(pkgDir, exportEntry);
    return fs.existsSync(resolved) ? resolved : null;
  }
  if (exportEntry && typeof exportEntry === "object") {
    for (const key of ["default", "import", "require", "types"]) {
      const candidate = exportEntry[key];
      if (typeof candidate === "string") {
        const resolved = path.resolve(pkgDir, candidate);
        if (fs.existsSync(resolved)) {
          return resolved;
        }
      }
    }
  }
  return null;
}

function hasResolvableEntryPoint(pkgDir, pkgJson) {
  const dotExport =
    pkgJson.exports && typeof pkgJson.exports === "object"
      ? pkgJson.exports["."]
      : typeof pkgJson.exports === "string"
        ? pkgJson.exports
        : undefined;

  if (dotExport !== undefined) {
    return resolveExportTarget(pkgDir, dotExport) !== null;
  }
  if (typeof pkgJson.main === "string" && pkgJson.main.trim().length > 0) {
    return fs.existsSync(path.resolve(pkgDir, pkgJson.main));
  }
  return (
    fs.existsSync(path.join(pkgDir, "src", "index.ts")) ||
    fs.existsSync(path.join(pkgDir, "src", "index.tsx"))
  );
}

function checkPublicBarrel(barrelPath) {
  const content = fs.readFileSync(barrelPath, "utf8");

  for (const match of content.matchAll(EXPORT_TEST_RE)) {
    const before = content.slice(0, match.index);
    const lineNo = before.split(/\r?\n/).length;
    report(
      barrelPath,
      "BARREL_TEST_REEXPORT",
      `line ${lineNo}: public barrel must not re-export test file '${match[1]}'`,
    );
  }

  const lines = content.split(/\r?\n/);
  for (let idx = 0; idx < lines.length; idx++) {
    const codePart = lines[idx].replace(/\/\/.*$/, "").trim();
    if (!codePart.startsWith("export ")) {
      continue;
    }
    const anyMatch = FORBIDDEN_ANY_RE.exec(codePart);
    if (anyMatch) {
      report(
        barrelPath,
        "BARREL_FORBIDDEN_ANY",
        `line ${idx + 1}: exported line contains forbidden '${anyMatch[0]}'`,
      );
    }
  }
}

function isInternalWorkspaceDep(depName, depSpec) {
  return (
    depName.startsWith("@mvu/") ||
    depSpec === "*" ||
    (typeof depSpec === "string" && depSpec.startsWith("workspace:"))
  );
}

const pkgJsonPaths = findPackageJsons(PACKAGES_DIR).sort();
const packages = [];
const workspaceNames = new Set();

for (const pkgPath of pkgJsonPaths) {
  let pkgJson;
  try {
    pkgJson = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  } catch (err) {
    report(pkgPath, "INVALID_JSON", `failed to parse package.json: ${String(err)}`);
    continue;
  }

  const pkgDir = path.dirname(pkgPath);
  const name = typeof pkgJson.name === "string" ? pkgJson.name.trim() : "";
  const version = typeof pkgJson.version === "string" ? pkgJson.version.trim() : "";

  if (!name) {
    report(pkgPath, "MISSING_NAME", "package.json must declare a non-empty 'name'");
  } else if (workspaceNames.has(name)) {
    report(pkgPath, "DUPLICATE_NAME", `duplicate workspace package name '${name}'`);
  } else {
    workspaceNames.add(name);
  }

  if (!version || !SEMVER_RE.test(version)) {
    report(pkgPath, "INVALID_VERSION", `package.json has invalid 'version': '${version}'`);
  }

  if (!hasResolvableEntryPoint(pkgDir, pkgJson)) {
    report(
      pkgPath,
      "UNRESOLVABLE_ENTRY",
      "package.json has no resolvable entry point (exports['.'], main, or src/index.ts(x))",
    );
  }

  for (const barrelName of ["index.ts", "index.tsx"]) {
    const barrelPath = path.join(pkgDir, "src", barrelName);
    if (fs.existsSync(barrelPath)) {
      checkPublicBarrel(barrelPath);
    }
  }

  packages.push({ pkgPath, pkgJson });
}

for (const { pkgPath, pkgJson } of packages) {
  for (const field of ["dependencies", "peerDependencies"]) {
    const deps = pkgJson[field];
    if (!deps || typeof deps !== "object") continue;
    for (const [depName, depSpec] of Object.entries(deps)) {
      if (isInternalWorkspaceDep(depName, depSpec) && !workspaceNames.has(depName)) {
        report(
          pkgPath,
          "DANGLING_WORKSPACE_DEP",
          `${field} references unknown workspace package '${depName}' ('${String(depSpec)}')`,
        );
      }
    }
  }
}

if (violations.length > 0) {
  console.error(`[check-public-api] FAIL: ${violations.length} violation(s) found:`);
  for (const v of violations) {
    console.error(`  - ${v}`);
  }
  process.exit(1);
}

console.log(
  `[check-public-api] PASS: ${packages.length} workspace packages verified, 0 violations`,
);
