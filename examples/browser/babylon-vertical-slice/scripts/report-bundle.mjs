import { readdir, readFile, stat } from "node:fs/promises";
import { join, relative } from "node:path";
import { gzipSync, brotliCompressSync, constants } from "node:zlib";

const root = new URL("../dist/", import.meta.url);
const rootPath = new URL("../dist/", import.meta.url).pathname;

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(path));
    else if (entry.isFile()) files.push(path);
  }
  return files;
}

const files = await walk(rootPath);
const assets = [];
for (const path of files) {
  const bytes = await readFile(path);
  const name = relative(rootPath, path).replaceAll("\\", "/");
  const kind = name.endsWith(".wasm") ? "wasm"
    : name.endsWith(".js") ? "javascript"
    : name.endsWith(".css") ? "css"
    : name.endsWith(".html") ? "html" : "other";
  assets.push({
    name,
    kind,
    raw: bytes.length,
    gzip: gzipSync(bytes, { level: 9 }).length,
    brotli: brotliCompressSync(bytes, {
      params: { [constants.BROTLI_PARAM_QUALITY]: 11 }
    }).length
  });
}

const sum = (kind, field) => assets
  .filter(asset => kind === "all" || asset.kind === kind)
  .reduce((total, asset) => total + asset[field], 0);
const format = value => `${(value / 1024).toFixed(2)} KiB`;

console.log("Production asset compression report (offline compression estimates)");
console.log("kind         raw          gzip         brotli");
for (const kind of ["javascript", "wasm", "css", "html", "all"]) {
  console.log(
    kind.padEnd(12),
    format(sum(kind, "raw")).padStart(12),
    format(sum(kind, "gzip")).padStart(12),
    format(sum(kind, "brotli")).padStart(12)
  );
}
console.log("\nLargest JavaScript assets:");
for (const asset of assets.filter(item => item.kind === "javascript")
  .sort((a, b) => b.raw - a.raw).slice(0, 10)) {
  console.log(
    `- ${asset.name}: ${format(asset.raw)} raw, ${format(asset.gzip)} gzip, ${format(asset.brotli)} brotli`
  );
}
console.log(`\nAsset files: ${assets.length}`);
console.log("Note: compressed sizes are local estimates, not measured CDN transfer sizes.");
