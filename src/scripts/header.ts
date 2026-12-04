/**
 * Header: Mobilmenü, Sprachauswahl und aktive Navigation.
 */
const header = document.querySelector<HTMLElement>('[data-header]');

if (header) {
  // Mobilmenü
  const toggle = header.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = header.querySelector<HTMLElement>('[data-mobile-menu]');

  const setMenu = (open: boolean) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    toggle.querySelector('[data-icon-open]')?.classList.toggle('hidden', open);
    toggle.querySelector('[data-icon-close]')?.classList.toggle('hidden', !open);
    toggle.querySelector('[data-label-open]')?.classList.toggle('hidden', open);
    toggle.querySelector('[data-label-close]')?.classList.toggle('hidden', !open);
  };

  toggle?.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  // Menü schließen, sobald der Tastaturfokus den Header verlässt (nicht beim Wechsel zum Menü-Knopf)
  header.addEventListener('focusout', (event) => {
    const next = (event as FocusEvent).relatedTarget as Node | null;
    if (next && !header.contains(next) && toggle?.getAttribute('aria-expanded') === 'true') setMenu(false);
  });

  // Sprachauswahl (Desktop)
  const switcher = header.querySelector<HTMLElement>('[data-lang-switcher]');
  const langToggle = switcher?.querySelector<HTMLButtonElement>('[data-lang-toggle]');
  const langMenu = switcher?.querySelector<HTMLElement>('[data-lang-menu]');

  const setLang = (open: boolean) => {
    if (!langToggle || !langMenu) return;
    langToggle.setAttribute('aria-expanded', String(open));
    langMenu.hidden = !open;
    langToggle.querySelector('[data-lang-chevron]')?.classList.toggle('rotate-180', open);
  };

  langToggle?.addEventListener('click', (event) => {
    event.stopPropagation();
    setLang(langToggle.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('click', (event) => {
    if (switcher && !switcher.contains(event.target as Node)) setLang(false);
  });

  switcher?.addEventListener('focusout', (event) => {
    const next = (event as FocusEvent).relatedTarget as Node | null;
    if (next && !switcher.contains(next)) setLang(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (langToggle?.getAttribute('aria-expanded') === 'true') {
      setLang(false);
      langToggle.focus();
    }
    if (toggle?.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      toggle.focus();
    }
  });

  // Mobilmenü schließen, wenn auf Desktop-Breite gewechselt wird
  const desktop = window.matchMedia('(min-width: 64rem)');
  desktop.addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });

  // Aktive Sektion in der Navigation markieren (nur auf der Startseite)
  const links = Array.from(header.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  const sections = ['home', 'services', 'about', 'vision-mission', 'contact']
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);

  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let current = '';
        let best = 0;
        for (const [id, ratio] of visible) {
          if (ratio > best) {
            best = ratio;
            current = id;
          }
        }
        links.forEach((link) => {
          link.dataset.active = String(link.dataset.navLink === current);
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0, 0.01, 0.25, 0.5, 0.75, 1] },
    );
    sections.forEach((section) => observer.observe(section));
  } else if (location.pathname.includes('/karriere/')) {
    links.forEach((link) => {
      link.dataset.active = String(link.dataset.navLink === 'career');
    });
  }
}
