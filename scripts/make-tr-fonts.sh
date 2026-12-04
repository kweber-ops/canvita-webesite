#!/usr/bin/env bash
# Erzeugt kleine Schriftdateien nur mit den türkischen Sonderzeichen Ğ ğ İ Ş ş.
#
# Warum: Die übrigen türkischen Zeichen (ç ı ö ü â î û) stecken schon im „latin“-Zeichensatz.
# Ohne diese Dateien lädt jede türkische Seite die kompletten „latin-ext“-Dateien nach
# (Inter 85 KB, Cormorant normal und kursiv je 34 KB). Das verzögert auf langsamen
# Mobilverbindungen das Erscheinen der Überschrift um etwa eine Sekunde.
#
# Die Dateien liegen fertig in src/assets/fonts/. Neu erzeugen nur nach einem Update der
# Fontsource-Pakete:
#   pip install fonttools brotli
#   npm run fonts:tr
#
# Lizenz: Inter und Cormorant Garamond stehen unter der SIL Open Font License 1.1;
# Teilmengen (Subsets) sind erlaubt, Urheber- und Lizenzangaben bleiben in der Datei erhalten.
set -euo pipefail
cd "$(dirname "$0")/.."

TR_UNICODES='U+011E-011F,U+0130,U+015E-015F'
OUT=src/assets/fonts
mkdir -p "$OUT"

subset() {
  pyftsubset "$1" \
    --unicodes="$TR_UNICODES" \
    --layout-features='*' \
    --flavor=woff2 \
    --output-file="$2"
  echo "$2: $(wc -c <"$2") Bytes"
}

subset node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2 "$OUT/inter-tr-wght-normal.woff2"
subset node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-ext-wght-normal.woff2 "$OUT/cormorant-garamond-tr-wght-normal.woff2"
subset node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-ext-wght-italic.woff2 "$OUT/cormorant-garamond-tr-wght-italic.woff2"
