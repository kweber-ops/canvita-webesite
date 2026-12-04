import type { ImageMetadata } from 'astro';
import type { Lang } from '../../i18n/utils';

/**
 * Foto-Slots der Website.
 *
 * Ein Foto wird automatisch verwendet, sobald in diesem Ordner eine Datei mit dem
 * Slot-Namen liegt, z. B. `hero.jpg`, `about.webp` oder `career.png`.
 * Fehlt die Datei, zeigt die Seite stattdessen eine Illustration mit dem Canvita-Logo.
 *
 * Beim Austauschen eines Fotos bitte auch den Alternativtext (alt) unten anpassen
 * und die Quelle in CREDITS.md eintragen.
 */
const files = import.meta.glob<{ default: ImageMetadata }>('./*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

function findPhoto(slot: string): ImageMetadata | undefined {
  const key = Object.keys(files).find((path) => path.replace('./', '').split('.')[0] === slot);
  return key ? files[key]?.default : undefined;
}

export type PhotoSlot = 'hero' | 'about' | 'career';

export interface Photo {
  src: ImageMetadata | undefined;
  /** Bildausschnitt für object-position, z. B. "50% 30%" */
  position: string;
  alt: Record<Lang, string>;
}

export const photos: Record<PhotoSlot, Photo> = {
  hero: {
    src: findPhoto('hero'),
    position: '50% 40%',
    alt: {
      de: 'Pflegekraft im vertrauten Gespräch mit einer älteren Dame in ihrem Zuhause',
      en: 'Caregiver in a warm conversation with an elderly woman in her home',
      tr: 'Bakım uzmanı, yaşlı bir kadınla evinde samimi bir sohbette',
    },
  },
  about: {
    src: findPhoto('about'),
    position: '50% 50%',
    alt: {
      de: 'Eine Pflegekraft hält behutsam die Hände eines älteren Menschen',
      en: 'A caregiver gently holding the hands of an elderly person',
      tr: 'Bir bakım uzmanı, yaşlı bir kişinin ellerini şefkatle tutuyor',
    },
  },
  career: {
    src: findPhoto('career'),
    position: '50% 35%',
    alt: {
      de: 'Freundliche Pflegekraft bei der Arbeit',
      en: 'Friendly caregiver at work',
      tr: 'Güler yüzlü bir bakım uzmanı işinin başında',
    },
  },
};
