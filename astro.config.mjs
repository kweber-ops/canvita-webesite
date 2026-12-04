// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const latin =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
// Türkische Sonderzeichen Ğ ğ İ Ş ş: kommen aus kleinen eigenen Dateien (scripts/make-tr-fonts.sh) und sind
// deshalb aus „latin-ext“ herausgenommen. So lädt eine türkische Seite nur wenige KB statt der großen latin-ext-Dateien.
// „latin-ext“ enthält auch keine Zeichen aus „latin“ (z. B. ı U+0131): Bei überlappenden Bereichen prüft der Browser
// die zuletzt definierte Datei zuerst und würde sonst für ein einzelnes „ı“ die komplette latin-ext-Datei laden.
const turkish = 'U+011E-011F,U+0130,U+015E-015F';
const latinExt =
  'U+0100-011D,U+0120-012F,U+0132-0151,U+0154-015D,U+0160-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.pflegecanvita.de',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  i18n: {
    locales: ['de', 'en', 'tr'],
    defaultLocale: 'de',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'de',
        locales: { de: 'de-DE', en: 'en', tr: 'tr-TR' },
      },
      // Danke-Seiten und 404 gehören nicht in die Sitemap
      filter: (page) => !/\/danke\/$/.test(page) && !/\/404\/?$/.test(page),
    }),
  ],
  // Schriften werden lokal aus den Fontsource-Paketen ausgeliefert (kein Google-CDN, DSGVO-freundlich)
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
            unicodeRange: [latin],
          },
          {
            src: ['./node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
            unicodeRange: [latinExt],
          },
          {
            src: ['./src/assets/fonts/inter-tr-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
            unicodeRange: [turkish],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      // Klassische Garamond-Antiqua für Überschriften (variabel 300–700, inkl. Kursive)
      name: 'Cormorant Garamond',
      cssVariable: '--font-cormorant',
      fallbacks: ['Garamond', 'Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['./node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2'],
            weight: '300 700',
            style: 'normal',
            unicodeRange: [latin],
          },
          {
            src: ['./node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-ext-wght-normal.woff2'],
            weight: '300 700',
            style: 'normal',
            unicodeRange: [latinExt],
          },
          {
            src: ['./node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-italic.woff2'],
            weight: '300 700',
            style: 'italic',
            unicodeRange: [latin],
          },
          {
            src: ['./node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-ext-wght-italic.woff2'],
            weight: '300 700',
            style: 'italic',
            unicodeRange: [latinExt],
          },
          {
            src: ['./src/assets/fonts/cormorant-garamond-tr-wght-normal.woff2'],
            weight: '300 700',
            style: 'normal',
            unicodeRange: [turkish],
          },
          {
            src: ['./src/assets/fonts/cormorant-garamond-tr-wght-italic.woff2'],
            weight: '300 700',
            style: 'italic',
            unicodeRange: [turkish],
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
