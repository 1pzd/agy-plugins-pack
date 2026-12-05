#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PLUGINS_SRC = path.join(ROOT_DIR, "plugins");
const MANIFEST_PATH = path.join(ROOT_DIR, "manifest.json");

const PRESERVE_IF_EXISTS = new Set([
  "config.json",
  "notify.json",
  "notify-state.json",
]);

function loadManifest() {
  return JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
}

function defaultPluginsDir() {
  return path.join(os.homedir(), ".gemini", "config", "plugins");
}

function parseArgs(argv) {
  const opts = {
    preset: "all",
    only: null,
    skip: new Set(),
    target: defaultPluginsDir(),
    dryRun: false,
    list: false,
    force: false,
    uninstall: null,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "-h" || a === "--help") opts.help = true;
    else if (a === "--list") opts.list = true;
    else if (a === "--dry-run") opts.dryRun = true;
    else if (a === "--force") opts.force = true;
    else if (a === "--preset" && argv[i + 1]) opts.preset = argv[++i];
    else if (a.startsWith("--preset=")) opts.preset = a.slice("--preset=".length);
    else if (a === "--only" && argv[i + 1]) {
      opts.only = new Set(argv[++i].split(",").map((s) => s.trim()).filter(Boolean));
    } else if (a.startsWith("--only=")) {
      opts.only = new Set(a.slice("--only=".length).split(",").map((s) => s.trim()).filter(Boolean));
    } else if (a === "--skip" && argv[i + 1]) {
      for (const s of argv[++i].split(",").map((x) => x.trim()).filter(Boolean)) opts.skip.add(s);
    } else if (a.startsWith("--skip=")) {
      for (const s of a.slice("--skip=".length).split(",").map((x) => x.trim()).filter(Boolean)) opts.skip.add(s);
    } else if (a === "--target" && argv[i + 1]) opts.target = path.resolve(argv[++i]);
    else if (a.startsWith("--target=")) opts.target = path.resolve(a.slice("--target=".length));
    else if (a === "--uninstall") {
      const next = argv[i + 1] && !argv[i + 1].startsWith("-") ? argv[++i] : "all";
      opts.uninstall = next;
    } else if (a.startsWith("--uninstall=")) {
      opts.uninstall = a.slice("--uninstall=".length) || "all";
    }
  }
  return opts;
}

function printHelp() {
  console.log(`agy-plugins-pack installer

Usage:
  node scripts/install.mjs [options]

Options:
  --list                    List all bundled plugins, authors, versions & licenses
  --preset <all|dev|science> Select plugin preset (default: all)
  --only <id1,id2,...>      Install only the listed plugin IDs
  --skip <id1,id2,...>      Exclude the listed plugin IDs
  --target <dir>            Install directory (default: ~/.gemini/config/plugins)
  --force                   Overwrite existing user local config files (config.json)
  --dry-run                 Preview actions without modifying any files
  --uninstall [all|id1,...] Remove installed plugins from target directory
  -h, --help                Show help
`);
}

function resolveSelection(manifest, opts) {
  let list = manifest.plugins;
  if (opts.only && opts.only.size > 0) {
    const known = new Set(list.map((p) => p.id));
    for (const id of opts.only) {
      if (!known.has(id)) throw new Error(`Unknown plugin ID in --only: ${id}`);
    }
    list = list.filter((p) => opts.only.has(p.id));
  } else if (opts.preset && opts.preset !== "all") {
    if (opts.preset !== "dev" && opts.preset !== "science") {
      throw new Error(`Unsupported preset "${opts.preset}". Use: all, dev, science.`);
    }
    list = list.filter((p) => p.preset === opts.preset);
  }
  if (opts.skip.size > 0) {
    list = list.filter((p) => !opts.skip.has(p.id));
  }
  return list;
}

function copyTree(srcDir, dstDir, { force, dryRun }) {
  let copied = 0;
  let preserved = 0;
  const locked = [];

  const walk = (curSrc, curDst) => {
    if (!dryRun) fs.mkdirSync(curDst, { recursive: true });
    for (const entry of fs.readdirSync(curSrc, { withFileTypes: true })) {
      const s = path.join(curSrc, entry.name);
      const d = path.join(curDst, entry.name);
      if (entry.isDirectory()) {
        walk(s, d);
      } else if (entry.isFile()) {
        const relTop = path.relative(srcDir, s);
        if (!force && PRESERVE_IF_EXISTS.has(relTop) && fs.existsSync(d)) {
          preserved++;
          continue;
        }
        if (dryRun) {
          copied++;
          continue;
        }
        try {
          fs.copyFileSync(s, d);
          copied++;
        } catch (err) {
          if (err && (err.code === "EPERM" || err.code === "EBUSY")) {
            locked.push(relTop);
          } else {
            throw err;
          }
        }
      }
    }
  };

  walk(srcDir, dstDir);
  return { copied, preserved, locked };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  const manifest = loadManifest();

  if (opts.list) {
    const rows = manifest.plugins.map((p) => {
      const exists = fs.existsSync(path.join(PLUGINS_SRC, p.id, "plugin.json"));
      return {
        id: p.id,
        version: p.version,
        preset: p.preset,
        license: p.license,
        author: p.author,
        ready: exists,
      };
    });
    console.table(rows);
    console.log(`Total plugins: ${rows.length} (all manifests present: ${rows.every((r) => r.ready)})`);
    return;
  }

  if (opts.uninstall !== null) {
    const ids = opts.uninstall === "all"
      ? manifest.plugins.map((p) => p.id)
      : opts.uninstall.split(",").map((s) => s.trim()).filter(Boolean);
    const results = [];
    for (const id of ids) {
      const targetDir = path.join(opts.target, id);
      if (!fs.existsSync(targetDir)) {
        results.push({ id, status: "not-installed" });
        continue;
      }
      if (opts.dryRun) {
        results.push({ id, status: "would-remove" });
        continue;
      }
      try {
        fs.rmSync(targetDir, { recursive: true, force: true });
        results.push({ id, status: "removed" });
      } catch (err) {
        results.push({ id, status: `locked (${err.code || err.message})` });
      }
    }
    console.log(JSON.stringify({ action: "uninstall", target: opts.target, results }, null, 2));
    return;
  }

  const selected = resolveSelection(manifest, opts);
  if (!opts.dryRun) fs.mkdirSync(opts.target, { recursive: true });

  const installed = [];
  let totalLocked = 0;

  for (const plugin of selected) {
    const srcDir = path.join(PLUGINS_SRC, plugin.id);
    if (!fs.existsSync(srcDir)) {
      throw new Error(`Missing bundled plugin directory: ${srcDir}`);
    }
    const dstDir = path.join(opts.target, plugin.id);
    const res = copyTree(srcDir, dstDir, { force: opts.force, dryRun: opts.dryRun });
    totalLocked += res.locked.length;
    installed.push({
      id: plugin.id,
      version: plugin.version,
      author: plugin.author,
      license: plugin.license,
      copiedFiles: res.copied,
      preservedConfigs: res.preserved,
      lockedFiles: res.locked.length,
    });
  }

  console.log(JSON.stringify({
    action: opts.dryRun ? "dry-run" : "installed",
    target: opts.target,
    preset: opts.only ? "custom" : opts.preset,
    count: installed.length,
    plugins: installed,
    notice: "Third-party plugins retain their original authors & licenses. See THIRD-PARTY-NOTICES.md.",
    nextStep: totalLocked > 0
      ? "Some running plugin files were locked; restart Antigravity (with --remote-debugging-port=0) and re-run if upgrading live plugins."
      : "Restart or reload Antigravity (use --remote-debugging-port=0 for Claude Studio & SlashDeck) and open a new session.",
  }, null, 2));
}

try {
  main();
} catch (err) {
  console.error("[agy-plugins-pack] Error:", err.message);
  process.exit(1);
}
