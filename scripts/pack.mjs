#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PLUGINS_DIR = path.join(ROOT_DIR, "plugins");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "manifest.json"), "utf8"));

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date) {
  const y = Math.max(1980, date.getFullYear()) - 1980;
  const dosTime = ((date.getHours() & 0x1f) << 11) | ((date.getMinutes() & 0x3f) << 5) | ((date.getSeconds() >> 1) & 0x1f);
  const dosDate = ((y & 0x7f) << 9) | (((date.getMonth() + 1) & 0x0f) << 5) | (date.getDate() & 0x1f);
  return { dosTime, dosDate };
}

function createZip(entries) {
  const locals = [];
  const centrals = [];
  let offset = 0;

  for (const item of entries) {
    const nameBuf = Buffer.from(item.zipPath, "utf8");
    const raw = fs.readFileSync(item.absPath);
    const stat = fs.statSync(item.absPath);
    const crc = crc32(raw);
    const compressed = zlib.deflateRawSync(raw, { level: 9 });
    const useDeflate = compressed.length < raw.length;
    const method = useDeflate ? 8 : 0;
    const payload = useDeflate ? compressed : raw;
    const { dosTime, dosDate } = dosDateTime(stat.mtime);

    const localHeader = Buffer.alloc(30 + nameBuf.length);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(payload.length, 18);
    localHeader.writeUInt32LE(raw.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);
    nameBuf.copy(localHeader, 30);

    const centralHeader = Buffer.alloc(46 + nameBuf.length);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(payload.length, 20);
    centralHeader.writeUInt32LE(raw.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);
    nameBuf.copy(centralHeader, 46);

    locals.push(localHeader, payload);
    centrals.push(centralHeader);
    offset += localHeader.length + payload.length;
  }

  const centralDir = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...locals, centralDir, eocd]);
}

function collectPluginFiles(pluginIds) {
  const out = [];
  for (const id of pluginIds) {
    const dir = path.join(PLUGINS_DIR, id);
    if (!fs.existsSync(dir)) throw new Error(`Missing plugin directory: ${dir}`);
    const walk = (d) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const fp = path.join(d, e.name);
        if (e.isDirectory()) walk(fp);
        else if (e.isFile()) {
          const rel = path.relative(PLUGINS_DIR, fp).replace(/\\/g, "/");
          out.push({ zipPath: rel, absPath: fp });
        }
      }
    };
    walk(dir);
  }
  out.sort((a, b) => a.zipPath.localeCompare(b.zipPath));
  return out;
}

fs.mkdirSync(DIST_DIR, { recursive: true });

const allIds = manifest.plugins.map((p) => p.id);
const devIds = manifest.plugins.filter((p) => p.preset === "dev").map((p) => p.id);

const targets = [
  { file: "agy-plugins-pack-all.zip", ids: allIds },
  { file: "agy-plugins-pack-dev.zip", ids: devIds },
];

const sums = [];
const report = [];

for (const t of targets) {
  const entries = collectPluginFiles(t.ids);
  const buf = createZip(entries);
  const outPath = path.join(DIST_DIR, t.file);
  fs.writeFileSync(outPath, buf);
  const sha = crypto.createHash("sha256").update(buf).digest("hex");
  sums.push(`${sha}  ${t.file}`);
  report.push({
    file: t.file,
    plugins: t.ids.length,
    files: entries.length,
    sizeMB: +(buf.length / 1048576).toFixed(2),
    bytes: buf.length,
    sha256: sha,
  });
}

fs.writeFileSync(path.join(DIST_DIR, "SHA256SUMS.txt"), sums.join("\n") + "\n", "utf8");
console.log(JSON.stringify({ version: manifest.version, artifacts: report }, null, 2));
