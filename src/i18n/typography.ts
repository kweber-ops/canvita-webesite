/**
 * Feinsatz für alle Texte. useTranslations() wendet ihn auf jedes Wörterbuch an, damit die Texte in
 * de.ts, en.ts und tr.ts mit normalen Leerzeichen gut lesbar und leicht änderbar bleiben.
 *
 * Geschützte Leerzeichen (U+00A0) verhindern unschöne Zeilenumbrüche:
 * - Gedankenstrich und Auslassungspunkte nie am Zeilenanfang: „zuhause – auch …“, „Wird gesendet …“
 * - Zahl und folgendes kurzes Wort bleiben zusammen: „24 Stunden“, „5 MB“, „§ 37 Abs. 3 SGB XI“
 *   (lange Wörter wie „7/24 ulaşılabilirlik“ dürfen umbrechen, sonst würde das Wort mitten getrennt)
 * - Abkürzungen bleiben zusammen: „z. B.“, „d. h.“, „u. a.“, „o. Ä.“
 * - Ein alleinstehendes Sternchen bleibt beim Wort davor: „Pflichtfelder sind mit * markiert.“
 */
const NBSP = ' ';

const rules: [RegExp, string][] = [
  [/ ([–…])/g, `${NBSP}$1`],
  [/§ (?=\d)/g, `§${NBSP}`],
  [/(\d) (?=[\p{L}§]\p{L}{0,7}(?!\p{L}))/gu, `$1${NBSP}`],
  [/\b([zZdDuUoO]\.) (?=\p{L}\.)/gu, `$1${NBSP}`],
  [/\b(Abs\.) (?=\d)/g, `$1${NBSP}`],
  [/\bSGB (?=[IVX]+\b)/g, `SGB${NBSP}`],
  [/ \*(?=[\s.]|$)/g, `${NBSP}*`],
];

/** Kennungen, Werte für die E-Mail und Sprachcodes bleiben unverändert. */
const untouchedKeys = new Set(['id', 'value', 'htmlLang', 'ogLocale']);

export function typeset(text: string): string {
  return rules.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), text);
}

/** Wendet typeset() auf alle Texte eines (verschachtelten) Wörterbuchs an. */
export function typesetDeep<T>(value: T): T {
  if (typeof value === 'string') return typeset(value) as T;
  if (Array.isArray(value)) return value.map((item) => typesetDeep(item)) as T;
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, untouchedKeys.has(key) ? item : typesetDeep(item)]),
    ) as T;
  }
  return value;
}
