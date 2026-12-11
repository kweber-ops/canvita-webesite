/**
 * Zentrale Firmendaten – hier ändern, nicht in den Komponenten.
 * Alle Angaben stammen von der bisherigen Website (Footer/Impressum).
 */
export const site = {
  name: 'Pflegedienst Canvita',
  shortName: 'Canvita',
  legalName: 'Canvita GmbH',
  claim: 'Pflege mit Herz und Vertrauen',
  url: 'https://www.pflegecanvita.de',
  email: 'info@pflegecanvita.de',
  phone: {
    display: '02151 1541467',
    href: 'tel:+4921511541467',
    international: '+49 2151 1541467',
  },
  phone2: {
    display: '02151 1541468',
    href: 'tel:+4921511541468',
  },
  fax: {
    display: '02151 1541469',
    international: '+49 2151 1541469',
  },
  address: {
    street: 'Breite Straße 45',
    zip: '47798',
    city: 'Krefeld',
    region: 'Nordrhein-Westfalen',
    country: 'DE',
  },
  geo: {
    lat: 51.3293591,
    lng: 6.561745,
  },
  /** Externer Routenplaner – wird erst beim Klick geöffnet. */
  routeUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Breite+Stra%C3%9Fe+45%2C+47798+Krefeld',
  /**
   * Social-Media-Profile. Leer lassen = Icon wird nicht angezeigt.
   * Die alte Website verlinkte nur auf die Startseiten von Facebook/Instagram/TikTok.
   */
  social: {
    facebook: '' as string,
    instagram: '' as string,
    tiktok: '' as string,
  },
  legal: {
    /**
     * Solange true, zeigt die Datenschutzseite einen gut sichtbaren Hinweis „Entwurf“.
     * Erst auf false setzen, wenn Datenschutzerklärung und Impressum rechtlich geprüft sind.
     */
    privacyDraft: true as boolean,
    managingDirectors: ['Mehmet Colak', 'Sümeyye Dere'],
    registerCourt: 'Amtsgericht Krefeld',
    registerNumber: 'HRB 21457',
    vatId: 'DE 459182548',
    ikNumber: '462546844',
    bank: {
      name: 'Volksbank Krefeld',
      iban: 'DE63 3206 0362 4062 7750 04',
      bic: 'GENODED1HTK',
    },
  },
  forms: {
    /** Maximale Größe des Lebenslaufs (Netlify erlaubt max. 8 MB pro Einsendung). */
    maxCvSizeMb: 5,
  },
} as const;

export type Site = typeof site;
