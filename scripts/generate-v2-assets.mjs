import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const require = createRequire(path.join(process.cwd(), "package.json"));
const sharp = require("sharp");

const SERVICES = [
  { file: "social-media.jpg", from: "#001957", to: "#003DDA", accent: "#9DB6FF" },
  { file: "content-creation.jpg", from: "#003DDA", to: "#001957", accent: "#EDF2FF" },
  { file: "app-development.jpg", from: "#001957", to: "#1D4ED8", accent: "#9DB6FF" },
  { file: "website-development.jpg", from: "#00257A", to: "#003DDA", accent: "#FFFFFF" },
  { file: "digital-marketing.jpg", from: "#003DDA", to: "#001957", accent: "#9DB6FF" },
  { file: "seo.jpg", from: "#001957", to: "#003DDA", accent: "#EDF2FF" },
  { file: "ai-automation.jpg", from: "#00144A", to: "#003DDA", accent: "#9DB6FF" },
];

function serviceSvg({ from, to, accent }, index) {
  const cx = 980 + (index % 3) * 40;
  const cy = 180 + (index % 2) * 50;
  return Buffer.from(`
    <svg width="1600" height="1000" viewBox="0 0 1600 1000" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${from}"/>
          <stop offset="100%" stop-color="${to}"/>
        </linearGradient>
      </defs>
      <rect width="1600" height="1000" fill="url(#g)"/>
      <circle cx="${cx}" cy="${cy}" r="260" fill="${accent}" fill-opacity="0.16"/>
      <circle cx="${cx + 180}" cy="${cy + 220}" r="160" fill="#FFFFFF" fill-opacity="0.08"/>
      <circle cx="220" cy="820" r="210" fill="#001957" fill-opacity="0.18"/>
    </svg>
  `);
}

function packIco(pngs) {
  const count = pngs.length;
  const headerSize = 6 + count * 16;
  let offset = headerSize;
  const entries = pngs.map((png) => {
    const entry = { png, offset, size: png.buffer.length, width: png.width, height: png.height };
    offset += png.buffer.length;
    return entry;
  });

  const buffer = Buffer.alloc(offset);
  buffer.writeUInt16LE(0, 0);
  buffer.writeUInt16LE(1, 2);
  buffer.writeUInt16LE(count, 4);

  entries.forEach((entry, i) => {
    const o = 6 + i * 16;
    buffer.writeUInt8(entry.width >= 256 ? 0 : entry.width, o);
    buffer.writeUInt8(entry.height >= 256 ? 0 : entry.height, o + 1);
    buffer.writeUInt8(0, o + 2);
    buffer.writeUInt8(0, o + 3);
    buffer.writeUInt16LE(1, o + 4);
    buffer.writeUInt16LE(32, o + 6);
    buffer.writeUInt32LE(entry.size, o + 8);
    buffer.writeUInt32LE(entry.offset, o + 12);
    entry.png.buffer.copy(buffer, entry.offset);
  });

  return buffer;
}

async function pngFromLogo(size) {
  const logo = await sharp("public/brand/logo-512.png")
    .resize(Math.round(size * 0.72), Math.round(size * 0.72), { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png()
    .toBuffer();

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    },
  })
    .composite([{ input: logo, gravity: "centre" }])
    .png()
    .toBuffer();
}

async function main() {
  await mkdir("public/services", { recursive: true });
  await mkdir("src/app", { recursive: true });

  for (const [index, service] of SERVICES.entries()) {
    await sharp(serviceSvg(service, index)).jpeg({ quality: 86 }).toFile(path.join("public/services", service.file));
  }

  const icon192 = await pngFromLogo(192);
  const icon48 = await pngFromLogo(48);
  const icon32 = await pngFromLogo(32);
  const icon16 = await pngFromLogo(16);
  const apple = await pngFromLogo(180);

  await writeFile("src/app/icon.png", icon192);
  await writeFile("src/app/apple-icon.png", apple);
  await writeFile("public/favicon-32.png", icon32);
  await writeFile("public/brand/icon-192.png", icon192);
  await writeFile(
    "src/app/favicon.ico",
    packIco([
      { buffer: icon16, width: 16, height: 16 },
      { buffer: icon32, width: 32, height: 32 },
      { buffer: icon48, width: 48, height: 48 },
    ])
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
