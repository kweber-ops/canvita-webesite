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
| Impressum, Datenschutz                                     | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` |
| Farben, Schriften, Abstände                                | `src/styles/global.css`                                  |

**Texte:** `de.ts` ist die Vorlage. `en.ts` und `tr.ts` müssen genau dieselbe Struktur haben; fehlt dort ein Text, bricht der Build mit einer Fehlermeldung ab. Text zwischen `*Sternchen*` in der Hero-Überschrift wird farbig hervorgehoben.

**Typografie:** In den Sprachdateien einfach normale Leerzeichen schreiben. `src/i18n/typography.ts` setzt beim Build automatisch geschützte Leerzeichen, damit nichts unschön umbricht: vor „–“ und „…“, nach „§“ und „Abs.“, zwischen Zahl und Wort („24 Stunden“) und in „SGB XI“. Sehr lange Wörter in Überschriften dürfen eine weiche Trennstelle enthalten, z. B. `'Behandlungs\u00adpflege'`; der Trennstrich erscheint nur, wenn das Wort am Zeilenende wirklich getrennt wird.

**Social Media:** In `src/config/site.ts` unter `social` die echten Profil-Adressen eintragen. Leere Einträge werden nicht angezeigt.

## Gestaltung

Klassisch-chic und ruhig: Überschriften in **Cormorant Garamond** (Antiqua), Fließtext in **Inter**. Navy trägt Text und Buttons, das Logo-Pink setzt nur Akzente. Statt Karten mit Schatten gibt es feine Haarlinien, fast eckige Formen und kleine Pflegekreuze als Ornament.

**Hero:** Links hinter der Überschrift pulsiert ein rosa Pflegekreuz, rechts etwas tiefer das Logo im runden Medaillon. Der Herzschlag stammt aus dem „Heartbeat Effect Button“ von 21st.dev (`@keyframes heartbeat` in `src/styles/global.css`). Auf Handy und Tablet sitzen beide kleiner in den Ecken.

- Das Kreuz ist bewusst rosa und abgerundet. Ein rotes Kreuz auf weißem Grund ist als Rotkreuz-Emblem geschützt und darf nicht verwendet werden.
- Unten links im Hero hält ein kleiner Knopf die Animation an, ein zweiter Klick setzt sie fort (Barrierefreiheit, WCAG 2.2.2). Seine Beschriftung wechselt passend zwischen „Animation anhalten“ und „Animation fortsetzen“.
- Bei „Bewegung reduzieren“ im Betriebssystem steht alles still und der Knopf wird ausgeblendet.
- Außerhalb des sichtbaren Bereichs pausiert die Animation, um Akku zu sparen.

**Ohne Fotos:** Wie das Original kommt die Seite ohne Fotos aus. Sollen später echte Teamfotos dazukommen, ist das jederzeit möglich. Echte Fotos vom eigenen Team wirken am persönlichsten, Stockfotos dürfen nie als „unser Team“ beschriftet werden.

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
- Die Feldnamen sind deutsch (`name`, `email`, `telefon`, `nachricht`, bei Bewerbungen außerdem `vorname`, `nachname`, `position`, `lebenslauf`), weil Netlify sie genau so als Beschriftung in die E-Mail ans Büro schreibt – egal, in welcher Sprache das Formular ausgefüllt wurde.
- Lebensläufe (nur PDF, max. 5 MB) speichert Netlify; in der E-Mail steht ein Link zur Datei. Netlify erlaubt höchstens 8 MB pro Einsendung.
- Einsendungen liegen im Netlify-Dashboard unter **Forms**. Bewerbungen bitte regelmäßig exportieren und dort löschen (Datenschutz).

## Rechtliches – vor dem Go-live

- **Datenschutzerklärung:** ist ein Entwurf und muss rechtlich geprüft werden. Solange in `src/config/site.ts` `privacyDraft: true` steht, zeigt die Seite einen gut sichtbaren Entwurfs-Hinweis, ist für Suchmaschinen gesperrt und steht nicht in der Sitemap. Nach der Prüfung auf `false` setzen.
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
| `npm run og-image`    | Erzeugt die Vorschaubilder für Social Media je Sprache (`public/og-image.jpg`, `og-image-en.jpg`, `og-image-tr.jpg`) aus Claim und Telefonnummer. Nach Änderungen daran neu ausführen; braucht Playwright |
| `npm run fonts:tr`    | Erzeugt die kleinen Schriftdateien mit Ğ ğ İ Ş ş in `src/assets/fonts/`. Nur nach einem Update der Schriftpakete nötig; braucht Python mit `pip install fonttools brotli` |

## Technik

- [Astro](https://astro.build) 7 (statischer Build) mit eingebauter Mehrsprachigkeit
- [Tailwind CSS](https://tailwindcss.com) 4
- Icons: [Lucide](https://lucide.dev); Social-Media-Logos: [Simple Icons](https://simpleicons.org) (CC0)
- Schriften selbst gehostet (Cormorant Garamond, Inter) – keine Verbindung zu Google Fonts. Türkische Seiten laden für Ğ ğ İ Ş ş eigene Mini-Dateien (je unter 4 KB) statt der großen Zeichensatz-Erweiterungen (Unicode-Bereiche in `src/config/font-ranges.mjs`).
- Karte: [Leaflet](https://leafletjs.com) + OpenStreetMap, wird erst nach Klick geladen
- Kaum JavaScript: Menü, Sprachauswahl, Leistungs-Dialoge, Formulare und Karte (Vanilla JS)
