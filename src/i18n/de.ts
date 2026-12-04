/**
 * Deutsche Texte – Referenz für alle Sprachen.
 * en.ts und tr.ts müssen exakt dieselbe Struktur haben (wird per TypeScript geprüft).
 */
export const de = {
  meta: {
    htmlLang: 'de',
    ogLocale: 'de_DE',
    home: {
      title: 'Pflegedienst Canvita – Ambulante Pflege mit Herz in Krefeld',
      description:
        'Ambulanter Pflegedienst in Krefeld: Grundpflege, Behandlungspflege, Verhinderungspflege und Beratung – einfühlsam, zuverlässig und rund um die Uhr erreichbar.',
    },
    career: {
      title: 'Karriere – Pflegedienst Canvita in Krefeld',
      description:
        'Werden Sie Teil unseres Pflegeteams in Krefeld. Bewerben Sie sich einfach online – als Pflegekraft, Pflegehelfer/in, in Hauswirtschaft oder Verwaltung.',
    },
    thanks: {
      title: 'Vielen Dank – Pflegedienst Canvita',
      description: 'Ihre Nachricht ist bei uns angekommen.',
    },
  },

  a11y: {
    skipToContent: 'Zum Inhalt springen',
    homeLink: 'Pflegedienst Canvita – zur Startseite',
    mainNav: 'Hauptnavigation',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    chooseLanguage: 'Sprache wählen',
    close: 'Schließen',
    callUs: 'Jetzt anrufen',
    external: 'öffnet in neuem Tab',
    required: 'Pflichtfeld',
  },

  nav: {
    home: 'Startseite',
    services: 'Leistungen',
    about: 'Über uns',
    vision: 'Vision & Mission',
    contact: 'Kontakt',
    career: 'Karriere',
    languageLabel: 'Sprache / Language / Dil',
  },

  hero: {
    eyebrow: 'Ambulanter Pflegedienst in Krefeld',
    /** Text zwischen *Sternchen* wird farbig hervorgehoben. */
    title: 'Professionelle Pflege & Betreuung für *Ihre Liebsten*',
    lead: 'Zuhause gut versorgt – einfühlsam, zuverlässig und rund um die Uhr erreichbar.',
    ctaPrimary: 'Beratung anfragen',
    badges: ['Rund um die Uhr erreichbar', 'Examinierte Pflegekräfte', 'Beratung bei Ihnen zuhause'],
    claim: 'Pflege mit Herz und Vertrauen',
    scrollHint: 'Weiter zu unseren Leistungen',
  },

  services: {
    eyebrow: 'Leistungen',
    title: 'Unsere Leistungen',
    lead: 'Alles, was es für ein selbstbestimmtes Leben zu Hause braucht.',
    more: 'Details ansehen',
    dialogCta: 'Beratung anfragen',
    dialogCall: 'Anrufen',
    quote: 'Wir nehmen uns Zeit, hören zu und gestalten Pflege so, wie der Mensch sie braucht.',
    quoteAuthor: 'Ihr Team von Canvita',
    items: [
      {
        id: 'grundpflege',
        title: 'Grundpflege',
        teaser: 'Hilfe bei Körperpflege, Ernährung und Mobilität – respektvoll und einfühlsam.',
        intro: 'Wir unterstützen Sie im Alltag – mit Zeit, Respekt und viel Herz.',
        points: [
          'Körperpflege: Waschen, Duschen, Baden',
          'Hilfe beim An- und Auskleiden',
          'Mobilisation und Bewegung',
          'Toilettengänge und Inkontinenzversorgung',
          'Unterstützung beim Essen und Trinken',
          'Mund- und Körperhygiene',
          'Lagern und Positionieren zur Druckentlastung',
          'Aktivierende Pflege für mehr Selbstständigkeit',
          'Begleitung zu Arztbesuchen und Terminen',
          'Kleine Hilfen im Haushalt (nach Absprache)',
        ],
      },
      {
        id: 'behandlungspflege',
        title: 'Behandlungspflege',
        teaser: 'Medizinische Versorgung durch examinierte Pflegekräfte – sicher und fachgerecht.',
        intro: 'Medizinische Maßnahmen führen wir fachgerecht bei Ihnen zuhause durch.',
        points: [
          'Medikamente richten und verabreichen',
          'Injektionen, z. B. Insulin oder Thromboseprophylaxe',
          'Blutdruck- und Blutzuckermessung',
          'Kontrolle der Vitalzeichen',
          'Verbandswechsel und Wundversorgung',
          'Dekubitusprophylaxe und -\u2060behandlung',
          'Kompressionsstrümpfe und Kompressionsverbände',
          'Stoma-, PEG- und Portversorgung',
          'Katheterpflege und -\u2060wechsel (ärztlich angeordnet)',
          'Hautpflege bei medizinischer Indikation',
          'Dokumentation und Beobachtung des Allgemeinzustands',
        ],
      },
      {
        id: 'erreichbarkeit',
        title: '24-Stunden-Erreichbarkeit',
        teaser: 'Pflege kennt keinen Feierabend – wir sind rund um die Uhr für Sie da.',
        intro: 'Pflege hört nicht nach Dienstschluss auf – und Sorgen auch nicht.',
        points: [
          'Notfallkontakt jederzeit erreichbar',
          'Auch abends, nachts, am Wochenende und an Feiertagen',
          'Schnelle Rückmeldung und Unterstützung',
          'Zeitnahe Organisation notwendiger Maßnahmen',
          'Sicherheit und Entlastung für Pflegebedürftige und Angehörige',
        ],
      },
      {
        id: 'betreuung',
        title: 'Betreuung & Alltagsbegleitung',
        teaser: 'Gesellschaft, Begleitung zu Terminen und Hilfe beim Einkauf – für mehr Lebensqualität.',
        intro: 'Mehr Lebensqualität durch Unterstützung und gemeinsame Zeit.',
        points: [
          'Unterstützung im Alltag',
          'Begleitung zu Terminen',
          'Hilfe beim Einkaufen',
          'Gemeinsame Aktivitäten und Gespräche',
        ],
      },
      {
        id: 'verhinderungspflege',
        title: 'Verhinderungspflege',
        teaser: 'Wir springen ein, wenn pflegende Angehörige eine Auszeit brauchen.',
        intro: 'Auch pflegende Angehörige brauchen Zeit zum Durchatmen.',
        points: [
          'Vertretung bei Terminen, Erledigungen oder einer kleinen Auszeit',
          'Pflege und Betreuung direkt bei Ihnen zuhause',
          'Gewohnte Abläufe bleiben erhalten',
          'Sicherheit und eine angenehme Atmosphäre',
        ],
      },
      {
        id: 'beratung',
        title: 'Beratungsbesuche',
        teaser: 'Persönliche Beratung bei Ihnen zuhause – auch nach § 37 Abs. 3 SGB XI.',
        intro: 'Jede Pflegesituation ist einzigartig – wir nehmen uns Zeit, sie zu verstehen.',
        points: [
          'Individuelle Beratung rund um Pflege und Versorgung',
          'Hilfe bei Anträgen, z. B. Pflegegrad oder Hilfsmittel',
          'Unterstützung bei Organisation und Entlastungsangeboten',
          'Beratungsbesuche nach § 37 Abs. 3 SGB XI',
          'Gemeinsame Lösungen mit Ihren Angehörigen',
          'Beratung direkt bei Ihnen zuhause',
        ],
      },
    ],
  },

  about: {
    eyebrow: 'Über uns',
    title: 'Professionelle Pflege mit Herz',
    text: 'Canvita ist Ihr ambulanter Pflegedienst in Krefeld. Unser qualifiziertes Team begleitet Menschen einfühlsam und zuverlässig – für ein würdevolles Leben im eigenen Zuhause.',
    values: [
      {
        id: 'qualitaet',
        title: 'Qualität & Kompetenz',
        text: 'Examinierte Pflegekräfte und regelmäßige Fortbildungen.',
      },
      {
        id: 'menschlichkeit',
        title: 'Menschlichkeit',
        text: 'Respekt und Wertschätzung für jeden Menschen.',
      },
      {
        id: 'zuverlaessigkeit',
        title: 'Zuverlässigkeit',
        text: 'Pünktlich, beständig und langfristig an Ihrer Seite.',
      },
    ],
  },

  vision: {
    eyebrow: 'Vision & Mission',
    title: 'Unsere Werte für ein würdevolles Leben',
    vision: {
      title: 'Unsere Vision',
      text: 'Jeder Mensch hat das Recht auf ein würdevolles, selbstbestimmtes Leben in vertrauter Umgebung – so lange wie möglich.',
    },
    mission: {
      title: 'Unsere Mission',
      text: 'Hochwertige, individuelle Pflege mit Herz und Kompetenz – für mehr Lebensqualität und spürbare Entlastung der Angehörigen.',
    },
  },

  contact: {
    eyebrow: 'Kontakt',
    title: 'Kontaktieren Sie uns',
    lead: 'Wir beraten Sie gern – persönlich und unverbindlich.',
    phoneLabel: 'Rufen Sie uns an',
    phoneHint: 'Rund um die Uhr erreichbar',
    phone2Label: 'Telefon 2',
    faxLabel: 'Fax',
    emailLabel: 'E-Mail',
    addressLabel: 'Adresse',
    route: 'Route planen',
    map: {
      title: 'Standort',
      consent:
        'Zum Anzeigen der Karte werden Daten von OpenStreetMap geladen. Dabei wird Ihre IP-Adresse an OpenStreetMap übertragen.',
      load: 'Karte laden',
      loading: 'Karte wird geladen …',
      error: 'Die Karte konnte nicht geladen werden.',
      markerTitle: 'Pflegedienst Canvita, Breite Straße 45, Krefeld',
    },
    formTitle: 'Schreiben Sie uns',
    formIntro: 'Wir melden uns innerhalb von 24 Stunden bei Ihnen.',
  },

  form: {
    name: 'Name',
    namePlaceholder: 'Ihr Name',
    email: 'E-Mail',
    emailPlaceholder: 'ihre.email@beispiel.de',
    phone: 'Telefon',
    phonePlaceholder: 'Für Rückfragen',
    optional: 'optional',
    message: 'Ihre Nachricht',
    messagePlaceholder: 'Wie können wir Ihnen helfen?',
    privacyBefore: 'Ich habe die ',
    privacyLink: 'Datenschutzerklärung',
    privacyAfter: ' gelesen und bin mit der Verarbeitung meiner Angaben einverstanden.',
    requiredNote: 'Pflichtfelder sind mit * markiert.',
    submit: 'Nachricht senden',
    sending: 'Wird gesendet …',
    successTitle: 'Vielen Dank!',
    successText: 'Ihre Nachricht ist bei uns angekommen. Wir melden uns innerhalb von 24 Stunden bei Ihnen.',
    errorText: 'Ihre Nachricht konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns an:',
    errors: {
      required: 'Bitte füllen Sie dieses Feld aus.',
      email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      consent: 'Bitte stimmen Sie der Datenschutzerklärung zu.',
      select: 'Bitte wählen Sie eine Position aus.',
      fileMissing: 'Bitte laden Sie Ihren Lebenslauf als PDF hoch.',
      fileType: 'Bitte wählen Sie eine PDF-Datei.',
      fileSize: 'Die Datei ist größer als 5 MB.',
    },
  },

  career: {
    eyebrow: 'Karriere',
    title: 'Karriere bei Canvita',
    lead: 'Werden Sie Teil unseres Teams – und helfen Sie uns, Menschen ein würdevolles Leben zu ermöglichen.',
    formTitle: 'Ihre Bewerbung',
    questions: 'Fragen vorab? Rufen Sie uns an:',
    firstName: 'Vorname',
    firstNamePlaceholder: 'Ihr Vorname',
    lastName: 'Nachname',
    lastNamePlaceholder: 'Ihr Nachname',
    phonePlaceholder: '+49 …',
    position: 'Fachrichtung / Position',
    positionPlaceholder: 'Bitte wählen …',
    /** value = Wert in der E-Mail (immer Deutsch), label = Anzeige */
    positions: [
      { value: 'Pflegekraft', label: 'Pflegekraft' },
      { value: 'Pflegehelfer/in', label: 'Pflegehelfer/in' },
      { value: 'Pflegedienstleitung', label: 'Pflegedienstleitung' },
      { value: 'Hauswirtschaft', label: 'Hauswirtschaft' },
      { value: 'Verwaltung', label: 'Verwaltung' },
      { value: 'Sonstiges', label: 'Sonstiges' },
    ],
    cv: 'Lebenslauf (PDF)',
    cvChoose: 'Datei auswählen',
    cvDrop: 'oder hierher ziehen',
    cvHint: 'PDF, max. 5 MB',
    cvRemove: 'Datei entfernen',
    message: 'Nachricht',
    messagePlaceholder: 'Erzählen Sie uns kurz etwas über sich …',
    submit: 'Bewerbung absenden',
    successTitle: 'Vielen Dank für Ihre Bewerbung!',
    successText: 'Wir haben Ihre Unterlagen erhalten und melden uns zeitnah bei Ihnen.',
  },

  thanks: {
    title: 'Vielen Dank!',
    text: 'Ihre Nachricht ist bei uns angekommen. Wir melden uns so schnell wie möglich bei Ihnen.',
    back: 'Zur Startseite',
  },

  footer: {
    text: 'Ihr ambulanter Pflegedienst in Krefeld – einfühlsam, zuverlässig und rund um die Uhr erreichbar.',
    quickLinks: 'Schnelllinks',
    services: 'Leistungen',
    contact: 'Kontakt',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    rights: 'Alle Rechte vorbehalten.',
    social: 'Folgen Sie uns',
  },
};

export type Dictionary = typeof de;
