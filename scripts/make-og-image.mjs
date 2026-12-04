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
const cormorantNormal = await dataUri(`${fonts}/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2`, 'font/woff2');
const cormorantItalic = await dataUri(`${fonts}/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2`, 'font/woff2');
const inter = await dataUri(`${fonts}/inter/files/inter-latin-wght-normal.woff2`, 'font/woff2');
const logo = await dataUri('src/assets/brand/canvita-logo.png', 'image/png');
const mark = await dataUri('src/assets/brand/canvita-mark.png', 'image/png');

/** Einfaches HTML-Escaping für Texte aus der Konfiguration. */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// „Pflege mit Herz und Vertrauen“ → zweiter Teil kursiv und in Rosé
const claimMatch = site.claim.match(/^(.*?\bmit)\s+(.+)$/);
const headline = claimMatch
  ? `${esc(claimMatch[1])}<br><em>${esc(claimMatch[2])}</em>`
  : esc(site.claim);
const domain = new URL(site.url).hostname.replace(/^www\./, '');

// Gleiches Pflegekreuz wie im Hero (rosa, abgerundet – bewusst kein Rotkreuz-Emblem)
const crossPath =
  'M10.5 2a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v8.5H28a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-8.5V28a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-8.5H2a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h8.5z';

const html = /* html */ `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<style>
  @font-face { font-family: 'Cormorant Garamond'; font-style: normal; font-weight: 300 700; src: url(${cormorantNormal}) format('woff2'); }
  @font-face { font-family: 'Cormorant Garamond'; font-style: italic; font-weight: 300 700; src: url(${cormorantItalic}) format('woff2'); }
  @font-face { font-family: 'Inter'; font-style: normal; font-weight: 100 900; src: url(${inter}) format('woff2'); }

  * { box-sizing: border-box; }
  html, body { margin: 0; width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; }
  body {
    position: relative;
    background: #fbf8f3;
    color: #1b1a36;
    font-family: 'Inter', sans-serif;
    font-variant-numeric: lining-nums;
    -webkit-font-smoothing: antialiased;
  }

  /* feiner Rahmen wie bei Briefpapier */
  .frame { position: absolute; inset: 26px; border: 1px solid rgba(29, 27, 58, 0.16); }

  /* Pflegekreuz und Logo-Medaillon wie im Hero */
  .cross { position: absolute; right: 196px; top: 104px; width: 104px; height: 104px; }
  .medallion {
    position: absolute; right: 78px; top: 268px; width: 196px; height: 196px;
    display: grid; place-items: center;
    border-radius: 50%; background: #fff;
    border: 1px solid rgba(29, 27, 58, 0.12);
    box-shadow: 0 0 0 12px rgba(232, 18, 95, 0.07);
  }
  .medallion img { width: 66%; height: 66%; object-fit: contain; }

  .content {
    position: absolute; inset: 0;
    padding: 66px 84px 70px;
    display: flex; flex-direction: column; align-items: flex-start;
  }
  .logo { height: 70px; width: auto; display: block; }

  .eyebrow {
    margin: auto 0 0;
    display: flex; align-items: center; gap: 18px;
    font-size: 20px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase;
    color: #2a2580;
  }
  .eyebrow::before { content: ''; width: 44px; height: 1px; background: #e8125f; }

  h1 {
    margin: 22px 0 0;
    font-family: 'Cormorant Garamond', serif;
    font-weight: 600;
    font-size: 96px;
    line-height: 1.04;
    letter-spacing: -0.01em;
  }
  h1 em { font-style: italic; font-weight: 500; color: #cf0d53; }

  .row { margin-top: 34px; display: flex; align-items: center; gap: 22px; }
  .phone {
    font-family: 'Cormorant Garamond', serif;
    font-size: 40px; font-weight: 600; color: #221e68; white-space: nowrap;
  }
  .sep { width: 10px; height: 10px; background:
    linear-gradient(#e8125f, #e8125f) center / 100% 32% no-repeat,
    linear-gradient(#e8125f, #e8125f) center / 32% 100% no-repeat; }
  .domain { font-size: 22px; font-weight: 500; letter-spacing: 0.04em; color: #55536b; }
</style>
</head>
<body>
  <div class="frame"></div>
  <svg class="cross" viewBox="0 0 30 30" aria-hidden="true"><path d="${crossPath}" fill="#f9578a"/></svg>
  <div class="medallion"><img src="${mark}" alt=""></div>

  <main class="content">
    <img class="logo" src="${logo}" alt="Canvita">
    <p class="eyebrow">Ambulanter Pflegedienst in ${esc(site.address.city)}</p>
    <h1>${headline}</h1>
    <div class="row">
      <span class="phone">${esc(site.phone.display)}</span>
      <span class="sep" aria-hidden="true"></span>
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

  // Sicherheitsprüfung: nichts darf über den Bildrand hinauslaufen oder Kreuz/Medaillon berühren
  const overflow = await page.evaluate(() => {
    const deco = [...document.querySelectorAll('.cross, .medallion')].map((el) => el.getBoundingClientRect());
    const hits = (r) => deco.some((d) => r.left < d.right + 24 && d.left - 24 < r.right && r.top < d.bottom && d.top < r.bottom);
    return [...document.querySelectorAll('.content *')]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.right > window.innerWidth - 60 || r.bottom > window.innerHeight - 40 || hits(r);
      })
      .map((el) => el.className || el.tagName);
  });
  if (overflow.length) console.warn(`Warnung: Elemente nahe am Rand oder an der Dekoration: ${overflow.join(', ')}`);

  await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
} finally {
  await browser.close();
}

const { size } = await stat(out);
console.log(`${relative(root, out)}  ${(size / 1024).toFixed(1)} KB`);
