import { de, type Dictionary } from './de';
import { en } from './en';
import { tr } from './tr';
import { typesetDeep } from './typography';

/** Sprachnamen immer in der jeweiligen Sprache selbst. */
export const languages = {
  de: { name: 'Deutsch', short: 'DE' },
  en: { name: 'English', short: 'EN' },
  tr: { name: 'Türkçe', short: 'TR' },
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'de';
export const langs = Object.keys(languages) as Lang[];
/** Sprachen mit eigenem URL-Präfix (/en/, /tr/). Deutsch liegt ohne Präfix auf /. */
export const prefixedLangs = langs.filter((l) => l !== defaultLang);

/** Wörterbücher mit Feinsatz (geschützte Leerzeichen, siehe typography.ts) */
const dictionaries: Record<Lang, Dictionary> = { de: typesetDeep(de), en: typesetDeep(en), tr: typesetDeep(tr) };

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && value in languages;
}

export function useTranslations(lang: Lang): Dictionary {
  return dictionaries[lang];
}

/**
 * Wandelt einen sprachneutralen Pfad (z. B. "/karriere/bewerbung/") in den Pfad der Sprache um.
 * Anker (#...) bleiben erhalten.
 */
export function localizePath(path: string, lang: Lang): string {
  const [rawPath, hash] = path.split('#');
  let p = rawPath || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  const localized = lang === defaultLang ? p : `/${lang}${p === '/' ? '/' : p}`;
  return hash !== undefined ? `${localized}#${hash}` : localized;
}

/** Entfernt ein Sprachpräfix und liefert Sprache + sprachneutralen Pfad. */
export function splitLocalePath(pathname: string): { lang: Lang; path: string } {
  const segments = pathname.split('/').filter(Boolean);
  const first = segments[0];
  if (isLang(first) && first !== defaultLang) {
    const rest = segments.slice(1).join('/');
    return { lang: first, path: rest ? `/${rest}/` : '/' };
  }
  const rest = segments.join('/');
  return { lang: defaultLang, path: rest ? `/${rest}/` : '/' };
}

/** Absolute URLs aller Sprachfassungen eines Pfads (für hreflang). */
export function alternateUrls(path: string, site: URL | string): { lang: Lang; href: string }[] {
  return langs.map((lang) => ({ lang, href: new URL(localizePath(path, lang), site).href }));
}

/** Startseiten-Anker in der jeweiligen Sprache, z. B. "/en/#services". */
export function sectionHref(section: string, lang: Lang): string {
  return localizePath(`/#${section}`, lang);
}
