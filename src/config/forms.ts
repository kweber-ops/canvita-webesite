import type { Lang } from '../i18n/utils';

/**
 * Netlify Forms
 * Die Formulare sind in public/__forms.html für Netlify registriert.
 * Per JavaScript wird an diese statische Datei gesendet; ohne JavaScript
 * läuft ein normaler POST auf die Danke-Seite (Attribut action).
 */
export const FORM_ENDPOINT = '/__forms.html';

/** Sprache der Anfrage – im Büro immer auf Deutsch lesbar. */
export const formLanguageName: Record<Lang, string> = {
  de: 'Deutsch',
  en: 'Englisch',
  tr: 'Türkisch',
};

/**
 * Betreff der Benachrichtigungs-Mail (immer Deutsch).
 * %{submissionId} ersetzt Netlify durch die Nummer der Einsendung.
 */
export function mailSubject(kind: 'kontakt' | 'bewerbung', lang: Lang): string {
  const base = kind === 'kontakt' ? 'Neue Kontaktanfrage' : 'Neue Bewerbung';
  const language = lang === 'de' ? '' : ` (${formLanguageName[lang]})`;
  return `${base}${language} über pflegecanvita.de – #%{submissionId}`;
}
