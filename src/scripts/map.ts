/**
 * Standortkarte: Leaflet + OpenStreetMap werden erst nach Klick auf „Karte laden“ geladen.
 * Vorher werden keine Daten an Dritte übertragen.
 */
// Nur die Adresse der CSS-Datei importieren – geladen wird sie erst beim Klick (nicht beim Seitenaufruf).
import leafletCssUrl from 'leaflet/dist/leaflet.css?url';

function loadStylesheet(href: string): Promise<void> {
  if (document.querySelector(`link[data-leaflet-css]`)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.dataset.leafletCss = '';
    link.onload = () => resolve();
    link.onerror = () => reject(new Error('Leaflet-CSS konnte nicht geladen werden'));
    document.head.append(link);
  });
}
const PIN = `
<svg width="44" height="54" viewBox="0 0 44 54" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M22 52C22 52 40 35.5 40 22A18 18 0 1 0 4 22C4 35.5 22 52 22 52Z" fill="#cf0d53" stroke="#ffffff" stroke-width="3"/>
  <g transform="translate(12 12.4) scale(0.84)">
    <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" fill="#ffffff"/>
  </g>
</svg>`;

for (const root of document.querySelectorAll<HTMLElement>('[data-map-consent]')) {
  const button = root.querySelector<HTMLButtonElement>('[data-map-load]');
  const status = root.querySelector<HTMLElement>('[data-map-status]');
  const placeholder = root.querySelector<HTMLElement>('[data-map-placeholder]');
  const container = root.querySelector<HTMLElement>('[data-map]');

  if (!button || !status || !placeholder || !container) continue;

  button.addEventListener('click', async () => {
    button.disabled = true;
    status.textContent = root.dataset.loading ?? '';

    try {
      const [{ default: L }] = await Promise.all([import('leaflet'), loadStylesheet(leafletCssUrl)]);
      const lat = Number(root.dataset.lat);
      const lng = Number(root.dataset.lng);
      const title = root.dataset.markerTitle ?? '';

      container.hidden = false;
      placeholder.hidden = true;

      const map = L.map(container, { scrollWheelZoom: false, zoomControl: false }).setView([lat, lng], 16);
      map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
      // Zoom-Knöpfe mit übersetzten Beschriftungen (Leaflet setzt title und aria-label)
      L.control
        .zoom({ zoomInTitle: root.dataset.zoomIn ?? 'Zoom in', zoomOutTitle: root.dataset.zoomOut ?? 'Zoom out' })
        .addTo(map);
      // Schließen-Knopf der Marker-Sprechblase übersetzen (Leaflet beschriftet ihn fest mit „Close popup“)
      map.on('popupopen', (event) => {
        event.popup
          .getElement()
          ?.querySelector('.leaflet-popup-close-button')
          ?.setAttribute('aria-label', root.dataset.close ?? 'Close');
      });

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
      }).addTo(map);

      const icon = L.divIcon({
        className: 'canvita-pin',
        html: PIN,
        iconSize: [44, 54],
        iconAnchor: [22, 52],
        popupAnchor: [0, -48],
      });

      const marker = L.marker([lat, lng], { icon, title, alt: title, keyboard: true })
        .addTo(map)
        .bindPopup(`<strong>${title}</strong>`);
      const markerElement = marker.getElement();

      // Leaflet-Schaltflächen (role="button") reagieren nur auf Enter; Leertaste soll wie bei Buttons auslösen
      // statt die Seite zu scrollen.
      container.addEventListener('keydown', (event) => {
        const target = event.target as HTMLElement;
        if (event.key !== ' ' || !target.matches('.leaflet-control-zoom a, .leaflet-popup-close-button, .leaflet-marker-icon')) return;
        event.preventDefault();
        if (!event.repeat) target.click();
      });
      // Esc schließt die Sprechblase auch, solange der Marker den Fokus hat
      markerElement?.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && marker.isPopupOpen()) {
          event.stopPropagation();
          map.closePopup();
        }
      });
      // Nach dem Schließen der Sprechblase Fokus zurück auf den Marker, statt mit dem Schließen-Knopf zu verschwinden
      // (Leaflet entfernt die Sprechblase erst nach dem Ausblenden; danach läge der Fokus am Seitenanfang)
      map.on('popupclose', (event) => {
        const popupElement = event.popup.getElement();
        const active = document.activeElement;
        if (!active || active === document.body || popupElement?.contains(active)) {
          markerElement?.focus({ preventScroll: true });
        }
      });

      status.textContent = '';
      container.focus({ preventScroll: true });
    } catch (error) {
      console.error(error);
      container.hidden = true;
      placeholder.hidden = false;
      status.textContent = root.dataset.error ?? '';
      button.disabled = false;
    }
  });
}
