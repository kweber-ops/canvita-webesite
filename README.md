# Pflegedienst Canvita – Website

Website des ambulanten Pflegedienstes **Canvita** in Krefeld, auf Deutsch, Englisch und Türkisch.
Die Seite ist statisch (kein Server, keine Datenbank) und wird auf **Netlify** gehostet.
Kontakt- und Bewerbungsformular senden über **Netlify Forms** eine E-Mail an `info@pflegecanvita.de`.

| Sprache  | Adresse                            |
| -------- | ---------------------------------- |
| Deutsch  | `/`, `/karriere/bewerbung/`        |
| Englisch | `/en/`, `/en/karriere/bewerbung/`  |
| Türkisch | `/tr/`, `/tr/karriere/bewerbung/`  |

Impressum (`/impressum/`) und Datenschutz (`/datenschutz/`) gibt es nur auf Deutsch; alle Sprachen verlinken dorthin.

## Schnellstart

Voraussetzung: Node.js 22.23.4 oder neuer (siehe `.nvmrc`).

```bash
npm install
```

```bash
npm run dev
```

Die Seite läuft dann unter http://localhost:4321.

```bash
npm run build
```

```bash
npm run preview
```

`npm run build` erzeugt die fertige Seite im Ordner `dist/`, `npm run preview` zeigt diesen Stand lokal an.

## Wo ändere ich was?

| Was                                                       | Datei                                                    |
| --------------------------------------------------------- | -------------------------------------------------------- |
| Telefon, Fax, E-Mail, Adresse, Impressumsdaten, Social Media | `src/config/site.ts`                                  |
| Texte auf Deutsch                                          | `src/i18n/de.ts`                                         |
| Texte auf Englisch / Türkisch                              | `src/i18n/en.ts`, `src/i18n/tr.ts`                       |
| Fotos                                                      | `src/assets/images/` (siehe unten)                       |
| Impressum, Datenschutz                                     | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` |
| Farben, Schriften, Abstände                                | `src/styles/global.css`                                  |

**Texte:** `de.ts` ist die Vorlage. `en.ts` und `tr.ts` müssen genau dieselbe Struktur haben; fehlt dort ein Text, bricht der Build mit einer Fehlermeldung ab. Text zwischen `*Sternchen*` in der Hero-Überschrift wird farbig hervorgehoben.

**Social Media:** In `src/config/site.ts` unter `social` die echten Profil-Adressen eintragen. Leere Einträge werden nicht angezeigt.

## Fotos austauschen

Es gibt drei Foto-Plätze: `hero` (Startseite oben), `about` (Über uns) und `career` (Karriere).
Liegt in `src/assets/images/` eine Datei mit diesem Namen (z. B. `hero.jpg`, `about.webp`, `career.png`), wird sie automatisch verwendet, verkleinert und als AVIF/WebP ausgeliefert. Fehlt die Datei, zeigt die Seite eine Illustration mit dem Canvita-Logo.

1. Foto in `src/assets/images/` ablegen (Hochformat, mindestens 1200 px breit).
2. In `src/assets/images/index.ts` den Alternativtext (alt) in allen drei Sprachen und bei Bedarf den Bildausschnitt (`position`) anpassen.
3. Bei Stockfotos Quelle und Lizenz in `src/assets/images/CREDITS.md` eintragen.

Echte Fotos vom eigenen Team wirken am persönlichsten. Stockfotos zeigen Models und dürfen nie als „unser Team“ beschriftet werden.

## Netlify einrichten

1. In Netlify **„Add new project → Import an existing project“** wählen und dieses GitHub-Repository verbinden. Build-Befehl, Ausgabeordner und Node-Version kommen automatisch aus `netlify.toml`.
2. **Forms → „Enable form detection“** einschalten und danach **neu deployen** („Deploys → Trigger deploy“). Ohne diesen Schritt nimmt Netlify keine Formulare an.
3. **Forms → Form notifications → „Add notification“ → „Email notification“** für die Formulare `kontakt` und `bewerbung` mit der Adresse `info@pflegecanvita.de` anlegen.
4. Netlify schickt an `info@pflegecanvita.de` eine Bestätigungsmail. Den Link darin **anklicken**, sonst werden keine Benachrichtigungen zugestellt.
5. Testanfrage über beide Formulare schicken und prüfen, ob die E-Mails ankommen (auch im Spam-Ordner nachsehen).
6. Erst nach der Abnahme die Domain `pflegecanvita.de` unter **Domain management** hinzufügen und die DNS-Einträge beim Domain-Anbieter umstellen (bisher zeigt die Domain auf Vercel).

### So funktionieren die Formulare

- Netlify erkennt die Formulare über die Vorlage `public/__forms.html`. Die Feldnamen dort müssen exakt mit den sichtbaren Formularen übereinstimmen, sonst verwirft Netlify Einsendungen ohne Fehlermeldung. Nach Änderungen an den Formularen deshalb prüfen:

  ```bash
  npm run build
  ```

  ```bash
  npm run check:forms
  ```

- Mit JavaScript werden die Formulare im Hintergrund gesendet und zeigen direkt eine Erfolgs- oder Fehlermeldung. Ohne JavaScript landet man nach dem Absenden auf der Seite `/danke/`.
- Spamschutz: verstecktes Honigtopf-Feld (`bot-field`) plus der automatische Spamfilter von Netlify.
- Die E-Mail hat einen sprechenden Betreff (z. B. „Neue Kontaktanfrage (Türkisch) über pflegecanvita.de – #…“). Das Feld `sprache` zeigt, in welcher Sprache geantwortet werden sollte. Weil das Feld `email` heißt, kann man direkt auf die Mail antworten.
- Lebensläufe (nur PDF, max. 5 MB) speichert Netlify; in der E-Mail steht ein Link zur Datei. Netlify erlaubt höchstens 8 MB pro Einsendung.
- Einsendungen liegen im Netlify-Dashboard unter **Forms**. Bewerbungen bitte regelmäßig exportieren und dort löschen (Datenschutz).

## Rechtliches – vor dem Go-live

- **Datenschutzerklärung:** ist ein Entwurf und muss rechtlich geprüft werden. Solange in `src/config/site.ts` `privacyDraft: true` steht, zeigt die Seite einen gut sichtbaren Entwurfs-Hinweis und ist für Suchmaschinen gesperrt. Nach der Prüfung auf `false` setzen.
- **Auftragsverarbeitung:** Mit Netlify einen AVV (Data Processing Agreement) abschließen, weil Anfragen und Lebensläufe dort gespeichert werden.
- **Impressum:** Inhalt stammt von der bisherigen Website. Bitte prüfen lassen, ob für den Pflegedienst weitere Angaben nötig sind (z. B. Berufsbezeichnung, Aufsichtsbehörde).
- **Übersetzungen:** Englisch und Türkisch sollte jemand mit Muttersprache gegenlesen.
- **Karte:** Die OpenStreetMap-Karte lädt erst nach Klick auf „Karte laden“. Vorher werden keine Daten an Dritte übertragen. Es gibt keine Cookies und kein Tracking.

## Hilfsskripte

| Befehl                | Zweck                                                                         |
| --------------------- | ----------------------------------------------------------------------------- |
| `npm run check`       | TypeScript- und Astro-Prüfung                                                 |
| `npm run check:forms` | Vergleicht die Formularfelder im Build mit `public/__forms.html`              |
| `npm run icons`       | Erzeugt Favicons und App-Icons aus `src/assets/brand/canvita-mark.png`         |
| `npm run og-image`    | Erzeugt das Vorschaubild für Social Media (`public/og-image.jpg`)             |

## Technik

- [Astro](https://astro.build) 7 (statischer Build) mit eingebauter Mehrsprachigkeit
- [Tailwind CSS](https://tailwindcss.com) 4
- Icons: [Lucide](https://lucide.dev); Social-Media-Logos: [Simple Icons](https://simpleicons.org) (CC0)
- Schriften selbst gehostet (Fraunces, Inter) – keine Verbindung zu Google Fonts
- Karte: [Leaflet](https://leafletjs.com) + OpenStreetMap, wird erst nach Klick geladen
- Kaum JavaScript: Menü, Sprachauswahl, Leistungs-Dialoge, Formulare und Karte (Vanilla JS)
