// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
// Unicode-Bereiche der Schriftdateien (latin, latin-ext, eigene türkische Teilmenge) – Erklärung dort
import { latin, latinExt, turkish } from './src/config/font-ranges.mjs';
import { site } from './src/config/site.ts';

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
        // gleiche hreflang-Werte wie im <head> der Seiten (Seo.astro)
        locales: { de: 'de', en: 'en', tr: 'tr' },
      },
      // Danke-Seiten, 404 und die Datenschutzerklärung im Entwurf (noindex) gehören nicht in die Sitemap
      filter: (page) =>
        !/\/danke\/$/.test(page) &&
        !/\/404\/?$/.test(page) &&
        !(site.legal.privacyDraft && /\/datenschutz\/$/.test(page)),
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
