/**
 * Leistungsdetails als native <dialog>-Fenster.
 * - „Details ansehen“ öffnet den passenden Dialog (ohne JavaScript bleibt es ein normaler Anker-Link).
 * - Schließen per X, Esc oder Klick auf den abgedunkelten Hintergrund.
 * - Direktlinks wie /#leistung-grundpflege öffnen den Dialog beim Laden.
 */
const dialogs = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[data-service-dialog]'));
const supported = typeof HTMLDialogElement === 'function' && 'showModal' in HTMLDialogElement.prototype;

if (dialogs.length > 0 && supported) {
  document.documentElement.classList.add('dialogs-ready');

  const byHash = (hash: string) => dialogs.find((dialog) => `#${dialog.id}` === hash);
  const pageUrl = (hash: string) => `${location.pathname}${location.search}${hash}`;

  /** Fokus wie beim normalen Öffnen auf „Schließen“, falls er auf dem Fenster selbst oder außerhalb liegt */
  const focusClose = (dialog: HTMLDialogElement) => {
    const active = document.activeElement;
    if (active === dialog || !dialog.contains(active)) {
      dialog.querySelector<HTMLElement>('[data-dialog-close]')?.focus();
    }
  };

  const open = (dialog: HTMLDialogElement) => {
    if (dialog.open) return;
    dialogs.forEach((other) => other.open && other.close());
    dialog.showModal();
    focusClose(dialog);
    history.replaceState(history.state, '', pageUrl(`#${dialog.id}`));
  };

  /** „Details ansehen“-Link der Leistung, zu der dieser Dialog gehört */
  const openerOf = (dialog: HTMLDialogElement) =>
    document.querySelector<HTMLElement>(`a[data-dialog-open][href$="#${dialog.id}"]`);

  // „Details ansehen“ und alle anderen Links auf #leistung-… dieser Seite (z. B. im Footer)
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const opener = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href*="#leistung-"]');
    if (!opener || opener.origin !== location.origin || opener.pathname !== location.pathname) return;
    const dialog = byHash(opener.hash);
    if (!dialog) return;
    event.preventDefault();
    open(dialog);
  });

  for (const dialog of dialogs) {
    dialog.querySelector('[data-dialog-close]')?.addEventListener('click', () => dialog.close());

    // Klick auf den Hintergrund (außerhalb des Fensters) schließt den Dialog
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside) dialog.close();
    });

    dialog.addEventListener('close', () => {
      if (dialog.dataset.keepHash) {
        delete dialog.dataset.keepHash;
        return;
      }
      if (location.hash === `#${dialog.id}`) history.replaceState(history.state, '', pageUrl('#services'));
      // Über einen Direktlink geöffnet, gibt es keinen Auslöser, zu dem der Browser den Fokus zurückgibt:
      // dann auf „Details ansehen“ der passenden Leistung, damit Tab an dieser Stelle weitergeht.
      const active = document.activeElement;
      if (!active || active === document.body || active === dialog) openerOf(dialog)?.focus();
    });

    // „Beratung anfragen“: Dialog schließen und zum Kontaktformular scrollen
    dialog.querySelector<HTMLAnchorElement>('a[data-dialog-cta]')?.addEventListener('click', (event) => {
      const link = event.currentTarget as HTMLAnchorElement;
      if (link.pathname !== location.pathname) return;
      const target = link.hash ? document.querySelector<HTMLElement>(link.hash) : null;
      if (!target) return;
      event.preventDefault();
      dialog.dataset.keepHash = 'true';
      dialog.close();
      history.replaceState(history.state, '', pageUrl(link.hash));
      target.scrollIntoView({ block: 'start' });
      target.focus({ preventScroll: true });
    });
  }

  const openFromHash = () => {
    const dialog = byHash(location.hash);
    if (!dialog) return null;
    document.getElementById('services')?.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior });
    open(dialog);
    return dialog;
  };

  const initial = openFromHash();
  if (initial && document.readyState !== 'complete') {
    // Beim Laden mit #leistung-… fokussiert der Browser kurz vor „load“ noch das Ankerziel, also das Fenster selbst.
    // Dann den Fokus wie beim normalen Öffnen auf „Schließen“ setzen.
    const redirect = () => focusClose(initial);
    initial.addEventListener('focus', redirect);
    window.addEventListener(
      'load',
      () => {
        if (initial.open) redirect();
        requestAnimationFrame(() => initial.removeEventListener('focus', redirect));
      },
      { once: true },
    );
  }
  window.addEventListener('hashchange', () => openFromHash());
}
