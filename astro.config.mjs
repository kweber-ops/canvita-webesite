// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const latin =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const latinExt =
  'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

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
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          {
            src: ['./node_modules/@fontsource-variable/fraunces/files/fraunces-latin-soft-normal.woff2'],
            weight: '100 900',
            style: 'normal',
            unicodeRange: [latin],
          },
          {
            src: ['./node_modules/@fontsource-variable/fraunces/files/fraunces-latin-ext-soft-normal.woff2'],
            weight: '100 900',
            style: 'normal',
            unicodeRange: [latinExt],
          },
          {
            src: ['./node_modules/@fontsource-variable/fraunces/files/fraunces-latin-soft-italic.woff2'],
            weight: '100 900',
            style: 'italic',
            unicodeRange: [latin],
          },
          {
            src: ['./node_modules/@fontsource-variable/fraunces/files/fraunces-latin-ext-soft-italic.woff2'],
            weight: '100 900',
            style: 'italic',
            unicodeRange: [latinExt],
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
