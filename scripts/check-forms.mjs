#!/usr/bin/env node
/**
 * Prüft die Netlify-Formulare: Stimmen die sichtbaren Formulare in dist/ mit der
 * Netlify-Vorlage public/__forms.html überein?
 *
 * Netlify registriert die Formulare ausschließlich über public/__forms.html. Felder, die dort
 * fehlen, werden beim Einsenden stillschweigend verworfen – deshalb muss jede Änderung an
 * ContactForm.astro / ApplicationForm.astro auch in public/__forms.html nachgezogen werden.
 *
 * Aufruf (nach dem Build):  npm run build && npm run check:forms
 * Ohne Abhängigkeiten – nur Node.js-Bordmittel. Exit-Code 1 bei Abweichungen.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const distDir = join(root, 'dist');
const skeletonPath = join(root, 'public', '__forms.html');
const distSkeletonPath = join(distDir, '__forms.html');

/** Formulare, die es auf der Website geben muss. */
const FORM_NAMES = ['kontakt', 'bewerbung'];
/** Formulare mit Datei-Upload – brauchen enctype="multipart/form-data". */
const MULTIPART_FORMS = new Set(['bewerbung']);
const MULTIPART = 'multipart/form-data';

// ---------------------------------------------------------------------------
// Einfacher HTML-Parser (reicht für die von Astro erzeugten Seiten)
// ---------------------------------------------------------------------------

/** Attribut-Teil eines Tags; Anführungszeichen dürfen ">" enthalten. */
const TAG_ATTRS = String.raw`(?:[^>"']|"[^"]*"|'[^']*')*`;
const FORM_RE = new RegExp(String.raw`<form(?=[\s/>])(${TAG_ATTRS})>([\s\S]*?)<\/form\s*>`, 'gi');
const FIELD_RE = new RegExp(String.raw`<(input|textarea|select)(?=[\s/>])(${TAG_ATTRS})>`, 'gi');
const ATTR_RE = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decodeEntities(value) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === '#') {
      const num = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isNaN(num) ? match : String.fromCodePoint(num);
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

function parseAttrs(source) {
  const attrs = new Map();
  for (const m of source.matchAll(ATTR_RE)) {
    const key = m[1].toLowerCase();
    if (!attrs.has(key)) attrs.set(key, decodeEntities(m[2] ?? m[3] ?? m[4] ?? ''));
  }
  return attrs;
}

/** Kommentare, Skripte und Styles entfernen, damit dort kein „<form“ gefunden wird. */
function stripNonMarkup(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script(?=[\s>])[\s\S]*?<\/script\s*>/gi, '')
    .replace(/<style(?=[\s>])[\s\S]*?<\/style\s*>/gi, '');
}

function parseForms(html) {
  return [...stripNonMarkup(html).matchAll(FORM_RE)].map((m) => {
    const attrs = parseAttrs(m[1]);
    const fields = [...m[2].matchAll(FIELD_RE)].map((f) => ({ tag: f[1].toLowerCase(), attrs: parseAttrs(f[2]) }));
    return {
      name: attrs.get('name') ?? '',
      attrs,
      fields,
      fieldNames: new Set(fields.map((f) => f.attrs.get('name')).filter(Boolean)),
    };
  });
}

// ---------------------------------------------------------------------------
// Prüfungen
// ---------------------------------------------------------------------------

/** Prüft das versteckte Feld form-name (Netlify ordnet die Einsendung darüber zu). */
function checkFormNameInput(form) {
  const input = form.fields.find((f) => f.tag === 'input' && f.attrs.get('name') === 'form-name');
  if (!input) return ['verstecktes Feld „form-name“ fehlt'];
  const issues = [];
  if ((input.attrs.get('type') ?? '').toLowerCase() !== 'hidden') issues.push('Feld „form-name“ ist nicht type="hidden"');
  const value = input.attrs.get('value') ?? '';
  if (value !== form.name) issues.push(`Feld „form-name“ hat den Wert „${value}“ statt „${form.name}“`);
  return issues;
}

function checkEnctype(form) {
  const needsMultipart =
    MULTIPART_FORMS.has(form.name) ||
    form.fields.some((f) => f.tag === 'input' && (f.attrs.get('type') ?? '').toLowerCase() === 'file');
  const enctype = (form.attrs.get('enctype') ?? '').toLowerCase();
  return needsMultipart && enctype !== MULTIPART ? [`enctype="${MULTIPART}" fehlt (Datei-Upload)`] : [];
}

const sorted = (set) => [...set].sort((a, b) => a.localeCompare(b));
const list = (items) => items.join(', ');

function htmlFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...htmlFiles(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const rel = (file) => relative(root, file).split(sep).join('/');

let failures = 0;
let warnings = 0;
const ok = (message) => console.log(`  ✓ ${message}`);
const warn = (message) => {
  warnings++;
  console.log(`  ⚠ ${message}`);
};
const fail = (message, details = []) => {
  failures++;
  console.log(`  ✗ ${message}`);
  for (const detail of details) console.log(`      – ${detail}`);
};

// --- Voraussetzungen ---------------------------------------------------------

if (!existsSync(distDir)) {
  console.error('✗ Ordner dist/ nicht gefunden. Bitte zuerst npm run build ausführen.');
  process.exit(1);
}
const pages = htmlFiles(distDir)
  .filter((file) => file !== distSkeletonPath)
  .sort((a, b) => rel(a).localeCompare(rel(b)));
if (pages.length === 0) {
  console.error('✗ Keine HTML-Seiten in dist/ gefunden. Bitte zuerst npm run build ausführen.');
  process.exit(1);
}
if (!existsSync(skeletonPath)) {
  console.error('✗ public/__forms.html fehlt – ohne diese Datei registriert Netlify keine Formulare.');
  process.exit(1);
}

console.log('Netlify-Formulare prüfen\n');

// --- 1. Vorlage public/__forms.html ------------------------------------------

console.log('Vorlage public/__forms.html');
const skeletonHtml = readFileSync(skeletonPath, 'utf8');
const skeleton = new Map();
for (const form of parseForms(skeletonHtml)) {
  if (skeleton.has(form.name)) fail(`Formular „${form.name}“ ist mehrfach vorhanden`);
  else skeleton.set(form.name, form);
}

for (const name of FORM_NAMES) {
  const form = skeleton.get(name);
  if (!form) {
    fail(`${name}: Formular fehlt`);
    continue;
  }
  const issues = [...checkFormNameInput(form), ...checkEnctype(form)];
  if (form.attrs.get('data-netlify') !== 'true') issues.push('data-netlify="true" fehlt');
  if (form.attrs.get('netlify-honeypot') !== 'bot-field') issues.push('netlify-honeypot="bot-field" fehlt');
  if (!form.fieldNames.has('bot-field')) issues.push('Honeypot-Feld „bot-field“ fehlt');
  if (issues.length > 0) fail(name, issues);
  else ok(`${name} (${form.fieldNames.size} Felder: ${list(sorted(form.fieldNames))})`);
}
for (const name of skeleton.keys()) {
  if (!FORM_NAMES.includes(name)) warn(`zusätzliches Formular „${name || '(ohne Namen)'}“ – wird nicht geprüft`);
}

// --- 2. Sichtbare Formulare in dist/ -----------------------------------------

console.log('\nSeiten in dist/');
const seen = new Map(FORM_NAMES.map((name) => [name, 0]));

for (const file of pages) {
  const forms = parseForms(readFileSync(file, 'utf8')).filter(
    (form) => FORM_NAMES.includes(form.name) || form.fieldNames.has('form-name'),
  );
  for (const form of forms) {
    const label = `${rel(file)} – ${form.name || '(Formular ohne Namen)'}`;
    const reference = skeleton.get(form.name);
    if (seen.has(form.name)) seen.set(form.name, seen.get(form.name) + 1);

    const issues = [...checkFormNameInput(form), ...checkEnctype(form)];
    if ((form.attrs.get('method') ?? '').toLowerCase() !== 'post') issues.push('method="POST" fehlt');
    if (form.attrs.has('data-netlify') || form.attrs.has('netlify')) {
      issues.push('sichtbares Formular darf kein data-netlify haben (Registrierung nur über public/__forms.html)');
    }
    if (!reference) {
      issues.push('Formular ist nicht in public/__forms.html registriert – Netlify würde Einsendungen verwerfen');
    } else {
      const missing = sorted(form.fieldNames).filter((field) => !reference.fieldNames.has(field));
      const extra = sorted(reference.fieldNames).filter((field) => !form.fieldNames.has(field));
      if (missing.length) issues.push(`fehlt in public/__forms.html (Netlify verwirft diese Felder): ${list(missing)}`);
      if (extra.length) issues.push(`nur in public/__forms.html, nicht im sichtbaren Formular: ${list(extra)}`);
    }

    if (issues.length > 0) fail(label, issues);
    else ok(`${label} (${form.fieldNames.size} Felder)`);
  }
}

for (const [name, count] of seen) {
  if (count === 0) fail(`kein sichtbares Formular „${name}“ in dist/ gefunden`);
}

// --- 3. Kopie der Vorlage im Build -------------------------------------------

console.log('\nBuild-Ausgabe');
if (!existsSync(distSkeletonPath)) {
  warn('dist/__forms.html fehlt – der Build ist älter als public/__forms.html. Nach npm run build erneut prüfen.');
} else if (readFileSync(distSkeletonPath, 'utf8') !== skeletonHtml) {
  warn('dist/__forms.html weicht von public/__forms.html ab – der Build ist veraltet. Nach npm run build erneut prüfen.');
} else {
  ok('dist/__forms.html entspricht public/__forms.html');
}

// --- Ergebnis ----------------------------------------------------------------

const total = [...seen.values()].reduce((sum, count) => sum + count, 0);
console.log('');
if (failures > 0) {
  console.log(`✗ ${failures} Problem(e) gefunden. Bitte public/__forms.html und die Formular-Komponenten angleichen.`);
  process.exit(1);
}
console.log(
  `✓ Alle ${total} sichtbaren Formulare stimmen mit public/__forms.html überein` +
    (warnings > 0 ? ` (${warnings} Hinweis${warnings === 1 ? '' : 'e'}).` : '.'),
);
