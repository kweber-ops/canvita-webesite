/**
 * Sanftes Einblenden von Elementen mit [data-reveal], sobald sie ins Bild scrollen.
 * Ohne JavaScript oder bei "weniger Bewegung" sind alle Inhalte sofort sichtbar (siehe global.css).
 */
const items = document.querySelectorAll<HTMLElement>('[data-reveal]');

if (items.length > 0) {
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    items.forEach((el) => observer.observe(el));
  }
}
