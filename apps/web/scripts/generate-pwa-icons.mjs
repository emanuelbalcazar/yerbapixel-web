// Recorta docs/brand/logo.jpeg y arma favicon e íconos de la PWA.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const logoPath = join(root, "../../docs/brand/logo.jpeg");

const source = sharp(logoPath);
const { data, info } = await source.ensureAlpha().raw().toBuffer({ resolveWithObject: true });

function pixel(x, y) {
  const index = (y * info.width + x) * 4;
  return [data[index], data[index + 1], data[index + 2]];
}

const background = pixel(2, 2);
let minX = info.width;
let minY = info.height;
let maxX = 0;
let maxY = 0;

for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    const [red, green, blue] = pixel(x, y);
    const delta = Math.abs(red - background[0]) + Math.abs(green - background[1]) + Math.abs(blue - background[2]);
    if (delta <= 18) continue;
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
}

const centerX = (minX + maxX) / 2;
const centerY = (minY + maxY) / 2;
const content = Math.max(maxX - minX + 1, maxY - minY + 1);

function cropSide(fillRatio) {
  const side = Math.ceil(content / fillRatio);
  const left = Math.round(centerX - side / 2);
  const top = Math.round(centerY - side / 2);
  if (left < 0 || top < 0 || left + side > info.width || top + side > info.height) {
    throw new Error(`El recorte ${side}px se sale del logo`);
  }
  return { left, top, width: side, height: side };
}

async function render(size, fillRatio) {
  return sharp(logoPath)
    .extract(cropSide(fillRatio))
    .resize(size, size)
    .ensureAlpha()
    .png()
    .toBuffer();
}

function ico(pngBuffer, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry[0] = size;
  entry[1] = size;
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(pngBuffer.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, pngBuffer]);
}

const iconsDir = join(root, "public", "icons");
mkdirSync(iconsDir, { recursive: true });

const anyFill = 0.86;
const maskableFill = 0.72;

writeFileSync(join(iconsDir, "icon-192.png"), await render(192, anyFill));
writeFileSync(join(iconsDir, "icon-512.png"), await render(512, anyFill));
writeFileSync(join(iconsDir, "icon-maskable-192.png"), await render(192, maskableFill));
writeFileSync(join(iconsDir, "icon-maskable-512.png"), await render(512, maskableFill));
writeFileSync(join(iconsDir, "apple-touch-icon.png"), await render(180, anyFill));

const faviconPng = await render(32, anyFill);
writeFileSync(join(root, "src", "app", "icon.png"), faviconPng);
writeFileSync(join(root, "src", "app", "favicon.ico"), ico(faviconPng, 32));

const [red, green, blue] = background;
const hex = `#${[red, green, blue].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
console.log(`fondo ${hex}`);
