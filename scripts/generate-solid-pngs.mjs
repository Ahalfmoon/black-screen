/**
 * Generates flat solid-colour PNGs for the image sitemap and static downloads.
 * Pure Node (zlib only) — no native deps. Run: node scripts/generate-solid-pngs.mjs
 * Output: public/images/solid/<color>-<width>x<height>.png
 */
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images", "solid");

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([length, typeBuf, data, crc]);
}

function solidPng(hex, width, height) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type: truecolor RGB
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  const rowBytes = width * 3;
  const raw = Buffer.alloc((rowBytes + 1) * height);
  const row = Buffer.alloc(rowBytes);
  for (let x = 0; x < width; x++) {
    row[x * 3] = r;
    row[x * 3 + 1] = g;
    row[x * 3 + 2] = b;
  }
  for (let y = 0; y < height; y++) {
    raw[y * (rowBytes + 1)] = 0; // filter: none
    row.copy(raw, y * (rowBytes + 1) + 1);
  }
  const idat = deflateSync(raw, { level: 9 });

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", idat),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const SIZES = [
  { w: 1920, h: 1080 },
  { w: 3840, h: 2160 },
  { w: 1080, h: 2340 },
  { w: 1170, h: 2532 },
];

const COLORS = [
  { name: "black", hex: "#000000" },
  { name: "white", hex: "#FFFFFF" },
];

mkdirSync(outDir, { recursive: true });

for (const color of COLORS) {
  for (const { w, h } of SIZES) {
    const file = join(outDir, `${color.name}-${w}x${h}.png`);
    const png = solidPng(color.hex, w, h);
    writeFileSync(file, png);
    console.log(`written ${color.name}-${w}x${h}.png (${png.length} bytes)`);
  }
}
