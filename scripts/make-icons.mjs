/**
 * Erzeugt Favicons und App-Icons für public/ aus den Marken-Dateien.
 *
 *   npm run icons
 *
 * Quellen:
 *   src/assets/brand/canvita-mark.png  – Bildmarke (Herz + Haus, transparenter Hintergrund)
 *   src/assets/brand/canvita-logo.png  – komplettes Logo (wird nur kopiert)
 *   public/favicon.svg                 – handgezeichnete, vereinfachte Bildmarke (Quelle für favicon.ico)
 *
 * Ergebnis in public/:
 *   apple-touch-icon.png (180×180), icon-192.png, icon-512.png, favicon.ico (16/32/48),
 *   brand/canvita-logo.png
 */
import { mkdir, readFile, writeFile, copyFile, stat } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const markPath = join(root, 'src/assets/brand/canvita-mark.png');
const logoPath = join(root, 'src/assets/brand/canvita-logo.png');
const faviconSvgPath = join(pub, 'favicon.svg');

const WEISS = { r: 255, g: 255, b: 255, alpha: 1 };

/** Bildmarke einmal laden und den transparenten Rand abschneiden, damit das Zentrieren exakt ist. */
const mark = await sharp(markPath).trim().png().toBuffer();

/**
 * Quadratisches, deckendes Icon: Bildmarke mittig auf Weiß.
 * @param {number} size    Kantenlänge in px
 * @param {number} padding Innenabstand je Seite als Anteil (0.12 = 12 %)
 */
async function iconPng(size, padding) {
  const inner = Math.round(size * (1 - 2 * padding));
  const scaled = await sharp(mark)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: WEISS } })
    .composite([{ input: scaled, gravity: 'center' }])
    // flatten entfernt den Alphakanal → Icon ist garantiert deckend (iOS füllt Transparenz sonst schwarz)
    .flatten({ background: WEISS })
    .png({ compressionLevel: 9, palette: true, quality: 95, effort: 10 })
    .toBuffer();
}

/**
 * Baut eine .ico-Datei aus PNG-Daten (PNG-in-ICO, unterstützt seit Windows Vista und von allen Browsern).
 * Aufbau: ICONDIR (6 Byte) + je Bild ein ICONDIRENTRY (16 Byte) + die PNG-Daten hintereinander.
 * @param {{ size: number, data: Buffer }[]} images
 */
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserviert
  header.writeUInt16LE(1, 2); // Typ 1 = Icon (2 wäre Cursor)
  header.writeUInt16LE(images.length, 4); // Anzahl Bilder

  const entries = Buffer.alloc(16 * images.length);
  let offset = header.length + entries.length;
  images.forEach(({ size, data }, i) => {
    const o = i * 16;
    entries.writeUInt8(size >= 256 ? 0 : size, o); // Breite (0 = 256)
    entries.writeUInt8(size >= 256 ? 0 : size, o + 1); // Höhe (0 = 256)
    entries.writeUInt8(0, o + 2); // Anzahl Palettenfarben (0 = keine Palette)
    entries.writeUInt8(0, o + 3); // reserviert
    entries.writeUInt16LE(1, o + 4); // Farbebenen
    entries.writeUInt16LE(32, o + 6); // Bit pro Pixel
    entries.writeUInt32LE(data.length, o + 8); // Größe der Bilddaten
    entries.writeUInt32LE(offset, o + 12); // Position der Bilddaten in der Datei
    offset += data.length;
  });

  return Buffer.concat([header, entries, ...images.map((img) => img.data)]);
}

/**
 * Favicon-Bilder direkt aus dem vereinfachten SVG rastern (nicht verkleinern):
 * Die detailreiche Bildmarke wäre bei 16 px nur ein Farbfleck, das SVG ist für kleine Größen gezeichnet.
 * viewBox ist 64 × 64, daher Dichte = 72 dpi × Zielgröße / 64.
 */
async function faviconPng(svg, size) {
  return sharp(svg, { density: (72 * size) / 64 })
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9, palette: false })
    .toBuffer();
}

async function write(file, data) {
  const path = join(pub, file);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, data);
  return path;
}

const written = [];

// Apple Touch Icon: 180 × 180, ca. 12 % Rand, deckend weiß
written.push(await write('apple-touch-icon.png', await iconPng(180, 0.12)));

// Manifest-Icons: ca. 14 % Rand, damit die Marke in der Safe-Zone maskierbarer Icons liegt
written.push(await write('icon-192.png', await iconPng(192, 0.14)));
written.push(await write('icon-512.png', await iconPng(512, 0.14)));

// favicon.ico mit 16, 32 und 48 px (PNG-codiert)
const svg = await readFile(faviconSvgPath);
const icoImages = [];
for (const size of [16, 32, 48]) icoImages.push({ size, data: await faviconPng(svg, size) });
written.push(await write('favicon.ico', buildIco(icoImages)));

// Logo unverändert nach public/brand kopieren (wird im JSON-LD als /brand/canvita-logo.png verwendet)
const logoTarget = join(pub, 'brand/canvita-logo.png');
await mkdir(dirname(logoTarget), { recursive: true });
await copyFile(logoPath, logoTarget);
written.push(logoTarget);

for (const path of written) {
  const { size } = await stat(path);
  console.log(`${relative(root, path).padEnd(32)} ${(size / 1024).toFixed(1).padStart(7)} KB`);
}
