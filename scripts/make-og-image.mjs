/**
 * Erzeugt das Open-Graph-Bild public/og-image.jpg (1200 × 630) für Link-Vorschauen
 * (WhatsApp, Facebook, LinkedIn, Messenger …).
 *
 *   npm run og-image
 *
 * Eine HTML-Seite wird mit Playwright/Chromium gerendert und als JPEG gespeichert.
 * Schriften und Logo werden als Data-URI eingebettet – es werden keine Netzwerkzugriffe benötigt.
 * Telefonnummer, Claim, Ort und Domain kommen aus src/config/site.ts.
 */
import { readFile, stat } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { site } from '../src/config/site.ts';

// Playwright ist keine Projekt-Abhängigkeit: require() findet auch eine globale Installation (NODE_PATH)
let chromium;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.error('Playwright fehlt. Einmalig installieren: npm i -D playwright && npx playwright install chromium');
  process.exit(1);
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public/og-image.jpg');
const WIDTH = 1200;
const HEIGHT = 630;

/** Datei als Data-URI einlesen. */
async function dataUri(path, mime) {
  return `data:${mime};base64,${(await readFile(join(root, path))).toString('base64')}`;
}

const fonts = 'node_modules/@fontsource-variable';
const frauncesNormal = await dataUri(`${fonts}/fraunces/files/fraunces-latin-soft-normal.woff2`, 'font/woff2');
const frauncesItalic = await dataUri(`${fonts}/fraunces/files/fraunces-latin-soft-italic.woff2`, 'font/woff2');
const inter = await dataUri(`${fonts}/inter/files/inter-latin-wght-normal.woff2`, 'font/woff2');
const logo = await dataUri('src/assets/brand/canvita-logo.png', 'image/png');

/** Einfaches HTML-Escaping für Texte aus der Konfiguration. */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// „Pflege mit Herz und Vertrauen“ → zweiter Teil kursiv und in Rosé
const claimMatch = site.claim.match(/^(.*?\bmit)\s+(.+)$/);
const headline = claimMatch
  ? `${esc(claimMatch[1])}<br><em>${esc(claimMatch[2])}</em>`
  : esc(site.claim);
const domain = new URL(site.url).hostname.replace(/^www\./, '');

const html = /* html */ `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: 'Fraunces'; font-style: normal; font-weight: 100 900; src: url(${frauncesNormal}) format('woff2'); }
  @font-face { font-family: 'Fraunces'; font-style: italic; font-weight: 100 900; src: url(${frauncesItalic}) format('woff2'); }
  @font-face { font-family: 'Inter'; font-style: normal; font-weight: 100 900; src: url(${inter}) format('woff2'); }

  * { box-sizing: border-box; }
  html, body { margin: 0; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    position: relative;
    background: #fbf8f3;
    color: #1d1b3a;
    font-family: 'Inter', sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  /* weiche, unscharfe Farbkreise im Hintergrund */
  .blob { position: absolute; border-radius: 50%; filter: blur(80px); }
  .blob.rose  { width: 620px; height: 620px; right: -170px; top: -250px; background: rgba(232, 18, 95, 0.20); }
  .blob.navy  { width: 560px; height: 560px; left: -230px; bottom: -330px; background: rgba(42, 37, 128, 0.16); }
  .blob.rose2 { width: 360px; height: 360px; right: 120px; bottom: -220px; background: rgba(232, 18, 95, 0.10); }
  .blob.navy2 { width: 300px; height: 300px; right: -90px; top: 250px; background: rgba(42, 37, 128, 0.08); }

  /* große, sehr zarte Herz-Linie als Anspielung auf die Bildmarke */
  .heart { position: absolute; right: -96px; top: 96px; width: 440px; height: 440px; opacity: 0.09; }

  .content {
    position: absolute; inset: 0;
    padding: 62px 80px 64px;
    display: flex; flex-direction: column; align-items: flex-start;
  }
  .logo { height: 84px; width: auto; display: block; }

  h1 {
    margin: auto 0 0;
    font-family: 'Fraunces', serif;
    font-weight: 600;
    font-variation-settings: 'SOFT' 100;
    font-size: 90px;
    line-height: 1.02;
    letter-spacing: -0.025em;
  }
  h1 em { font-style: italic; font-weight: 600; color: #cf0d53; }

  .sub {
    margin: 24px 0 0;
    font-size: 32px;
    font-weight: 500;
    letter-spacing: -0.01em;
    color: #3d3a5c;
  }

  .row { margin-top: 30px; display: flex; align-items: center; gap: 26px; }
  .pill {
    display: inline-flex; align-items: center; gap: 14px;
    padding: 15px 30px 15px 24px;
    border-radius: 999px;
    background: #2a2580;
    color: #fff;
    font-size: 30px; font-weight: 600; letter-spacing: 0.01em;
    font-variant-numeric: tabular-nums;
    box-shadow: 0 10px 24px -10px rgba(42, 37, 128, 0.55);
  }
  .pill svg { width: 28px; height: 28px; flex: none; }
  .domain { font-size: 24px; font-weight: 500; color: #5b5878; letter-spacing: 0.005em; }
</style>
</head>
<body>
  <div class="blob rose"></div>
  <div class="blob navy"></div>
  <div class="blob rose2"></div>
  <div class="blob navy2"></div>

  <svg class="heart" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M32 60 L9.33 27.43 A13 13 0 1 1 32 15 A13 13 0 1 1 54.67 27.43 Z"
          fill="none" stroke="#e8125f" stroke-width="2.4" stroke-linejoin="round"/>
  </svg>

  <main class="content">
    <img class="logo" src="${logo}" alt="Canvita">
    <h1>${headline}</h1>
    <p class="sub">Ambulanter Pflegedienst in ${esc(site.address.city)}</p>
    <div class="row">
      <span class="pill">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
        ${esc(site.phone.display)}
      </span>
      <span class="domain">${esc(domain)}</span>
    </div>
  </main>
</body>
</html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  // Alle Schriften laden und warten, bis sie bereit sind – sonst landet die Fallback-Schrift im Bild
  const loaded = await page.evaluate(async () => {
    await Promise.all([...document.fonts].map((f) => f.load()));
    await document.fonts.ready;
    return [...document.fonts].map((f) => `${f.family} ${f.style}: ${f.status}`);
  });
  const failed = loaded.filter((l) => !l.endsWith('loaded'));
  if (failed.length) throw new Error(`Schriften nicht geladen: ${failed.join(', ')}`);

  // Sicherheitsprüfung: nichts darf über den Bildrand hinauslaufen
  const overflow = await page.evaluate(() => {
    const els = document.querySelectorAll('.content *');
    return [...els]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.right > window.innerWidth - 40 || r.bottom > window.innerHeight - 30;
      })
      .map((el) => el.className || el.tagName);
  });
  if (overflow.length) console.warn(`Warnung: Elemente nahe am Rand/abgeschnitten: ${overflow.join(', ')}`);

  await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
} finally {
  await browser.close();
}

const { size } = await stat(out);
console.log(`${relative(root, out)}  ${(size / 1024).toFixed(1)} KB`);
