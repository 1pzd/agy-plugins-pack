import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.json"), "utf8"));

test("manifest contains all 11 expected plugins with valid plugin.json and no junk", () => {
  assert.equal(manifest.plugins.length, 11);
  const forbidden = new Set([".git", "node_modules", "__pycache__", "config.json", "notify.json", "notify-state.json", ".DS_Store", "Thumbs.db"]);

  for (const entry of manifest.plugins) {
    const dir = path.join(ROOT, "plugins", entry.id);
    assert.ok(fs.existsSync(dir), `Missing directory for ${entry.id}`);
    const pjPath = path.join(dir, "plugin.json");
    assert.ok(fs.existsSync(pjPath), `Missing plugin.json for ${entry.id}`);
    const pj = JSON.parse(fs.readFileSync(pjPath, "utf8"));
    assert.equal(pj.name, entry.id);
    assert.ok(entry.author && entry.upstream && entry.license, `Missing attribution fields for ${entry.id}`);

    const walk = (d) => {
      for (const item of fs.readdirSync(d, { withFileTypes: true })) {
        assert.ok(!forbidden.has(item.name), `Forbidden file/dir ${item.name} found inside ${entry.id}`);
        if (item.isDirectory()) walk(path.join(d, item.name));
      }
    };
    walk(dir);
  }
});

test("THIRD-PARTY-NOTICES.md credits every bundled plugin", () => {
  const notices = fs.readFileSync(path.join(ROOT, "THIRD-PARTY-NOTICES.md"), "utf8");
  for (const entry of manifest.plugins) {
    assert.ok(notices.includes(entry.id), `Missing ${entry.id} in THIRD-PARTY-NOTICES.md`);
  }
});

test("installer supports --preset dev, --only, config preservation, and --uninstall in temp target", () => {
  const tmpTarget = fs.mkdtempSync(path.join(os.tmpdir(), "agy-pack-test-"));
  try {
    // Pre-create user config.json to verify preservation
    const csDir = path.join(tmpTarget, "agy-claude-studio");
    fs.mkdirSync(csDir, { recursive: true });
    fs.writeFileSync(path.join(csDir, "config.json"), '{"customMarker":true}', "utf8");

    const outDev = execFileSync("node", [path.join(ROOT, "scripts/install.mjs"), "--preset", "dev", "--target", tmpTarget], {
      encoding: "utf8",
    });
    const parsedDev = JSON.parse(outDev);
    assert.equal(parsedDev.count, 6);
    assert.ok(fs.existsSync(path.join(tmpTarget, "agy-slash-deck", "plugin.json")));
    assert.ok(!fs.existsSync(path.join(tmpTarget, "chemistry")));
    assert.equal(fs.readFileSync(path.join(csDir, "config.json"), "utf8"), '{"customMarker":true}');

    const outAll = execFileSync("node", [path.join(ROOT, "scripts/install.mjs"), "--preset", "all", "--target", tmpTarget], {
      encoding: "utf8",
    });
    const parsedAll = JSON.parse(outAll);
    assert.equal(parsedAll.count, 11);
    assert.ok(fs.existsSync(path.join(tmpTarget, "structural-biology", "plugin.json")));

    execFileSync("node", [path.join(ROOT, "scripts/install.mjs"), "--uninstall", "all", "--target", tmpTarget], {
      encoding: "utf8",
    });
    assert.equal(fs.readdirSync(tmpTarget).length, 0);
  } finally {
    fs.rmSync(tmpTarget, { recursive: true, force: true });
  }
});

test("pack.mjs generates valid all and dev ZIP archives", () => {
  const out = execFileSync("node", [path.join(ROOT, "scripts/pack.mjs")], { encoding: "utf8" });
  const parsed = JSON.parse(out);
  assert.equal(parsed.artifacts.length, 2);
  for (const a of parsed.artifacts) {
    const zipPath = path.join(ROOT, "dist", a.file);
    assert.ok(fs.existsSync(zipPath));
    assert.ok(fs.statSync(zipPath).size > 100_000);
  }
  assert.ok(fs.existsSync(path.join(ROOT, "dist", "SHA256SUMS.txt")));
});
