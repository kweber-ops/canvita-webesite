/**
 * Kontakt- und Bewerbungsformular (Netlify Forms)
 * - Prüft Eingaben mit verständlichen, übersetzten Meldungen (Texte aus data-msg-* am <form>).
 * - Sendet per fetch an die statische Formular-Vorlage, damit Netlify die Einsendung annimmt.
 * - Ohne JavaScript funktioniert das Formular weiter als normaler POST auf die Danke-Seite.
 */
import { FORM_ENDPOINT } from '../config/forms';

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function fieldsOf(form: HTMLFormElement): Field[] {
  return Array.from(form.querySelectorAll<Field>('input, textarea, select')).filter(
    (field) => field.type !== 'hidden' && field.name !== 'bot-field' && !field.disabled,
  );
}

function validate(form: HTMLFormElement, field: Field): string {
  const msg = form.dataset;

  if (field instanceof HTMLInputElement && field.type === 'file') {
    const file = field.files?.[0];
    if (!file) return field.required ? (msg.msgFileMissing ?? '') : '';
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    if (!isPdf) return msg.msgFileType ?? '';
    const maxMb = Number(field.dataset.maxMb ?? '5');
    if (file.size > maxMb * 1024 * 1024) return msg.msgFileSize ?? '';
    return '';
  }

  if (field instanceof HTMLInputElement && field.type === 'checkbox') {
    return field.required && !field.checked ? (msg.msgConsent ?? '') : '';
  }

  const value = field.value.trim();
  if (field.required && value === '') {
    return field instanceof HTMLSelectElement ? (msg.msgSelect ?? '') : (msg.msgRequired ?? '');
  }
  if (field.type === 'email' && value !== '' && !EMAIL_PATTERN.test(value)) {
    return msg.msgEmail ?? '';
  }
  return '';
}

function showError(field: Field, message: string) {
  const error = document.getElementById(`${field.id}-error`);
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
  field.closest('[data-dropzone]')?.toggleAttribute('data-invalid', Boolean(message));
  if (!error) return;
  const text = error.querySelector('[data-error-text]');
  if (text) text.textContent = message;
  error.classList.toggle('is-visible', Boolean(message));
}

function check(form: HTMLFormElement, field: Field): boolean {
  const message = validate(form, field);
  showError(field, message);
  return message === '';
}

function setBusy(form: HTMLFormElement, busy: boolean) {
  const button = form.querySelector<HTMLButtonElement>('[data-submit]');
  if (!button) return;
  button.disabled = busy;
  button.setAttribute('aria-busy', String(busy));
  // hidden-Attribut statt Klasse: wirkt immer (Preflight setzt display:none !important)
  const idleLabel = button.querySelector<HTMLElement>('[data-submit-idle]');
  const busyLabel = button.querySelector<HTMLElement>('[data-submit-busy]');
  if (idleLabel) idleLabel.hidden = busy;
  if (busyLabel) busyLabel.hidden = !busy;
}

function showSendError(form: HTMLFormElement, visible: boolean) {
  const error = form.querySelector<HTMLElement>('[data-form-error]');
  if (error) error.hidden = !visible;
}

function showSuccess(form: HTMLFormElement) {
  const body = form.querySelector<HTMLElement>('[data-form-body]');
  const success = form.querySelector<HTMLElement>('[data-form-success]');
  form.reset();
  form.dispatchEvent(new Event('form:reset'));
  if (body) body.hidden = true;
  if (success) {
    success.hidden = false;
    success.focus();
  }
}

async function send(form: HTMLFormElement) {
  const data = new FormData(form);
  const isMultipart = form.enctype === 'multipart/form-data';
  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    ...(isMultipart
      ? { body: data } // Browser setzt Content-Type inkl. Boundary selbst
      : {
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
        }),
  });
  if (!response.ok) throw new Error(`Formular-Versand fehlgeschlagen (${response.status})`);
}

function setupDropzone(form: HTMLFormElement) {
  const zone = form.querySelector<HTMLElement>('[data-dropzone]');
  const input = zone?.querySelector<HTMLInputElement>('input[type="file"]');
  const info = form.querySelector<HTMLElement>('[data-file-info]');
  const name = form.querySelector<HTMLElement>('[data-file-name]');
  const size = form.querySelector<HTMLElement>('[data-file-size]');
  const remove = form.querySelector<HTMLButtonElement>('[data-file-remove]');
  if (!zone || !input) return;

  const update = () => {
    const file = input.files?.[0];
    if (info) info.hidden = !file;
    if (file && name) name.textContent = file.name;
    if (file && size) size.textContent = `${(file.size / (1024 * 1024)).toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1, minimumFractionDigits: 1 })} MB`;
  };

  input.addEventListener('change', () => {
    update();
    if (input.files?.length || form.dataset.validated) check(form, input);
  });

  remove?.addEventListener('click', () => {
    input.value = '';
    update();
    if (form.dataset.validated) check(form, input);
    input.focus();
  });

  form.addEventListener('form:reset', update);

  const stop = (event: DragEvent) => {
    event.preventDefault();
    event.stopPropagation();
  };

  zone.addEventListener('dragenter', (event) => {
    stop(event);
    zone.setAttribute('data-dragging', '');
  });
  zone.addEventListener('dragover', (event) => {
    stop(event);
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    zone.setAttribute('data-dragging', '');
  });
  zone.addEventListener('dragleave', (event) => {
    if (event.relatedTarget instanceof Node && zone.contains(event.relatedTarget)) return;
    zone.removeAttribute('data-dragging');
  });
  zone.addEventListener('drop', (event) => {
    stop(event);
    zone.removeAttribute('data-dragging');
    const files = event.dataTransfer?.files;
    if (!files || files.length === 0) return;
    const transfer = new DataTransfer();
    transfer.items.add(files[0]!);
    input.files = transfer.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  });

  // Dateien, die neben der Ablagefläche losgelassen werden, nicht im Browser öffnen
  // (sonst gingen die bisherigen Eingaben verloren).
  window.addEventListener('dragover', (event) => {
    if (event.dataTransfer?.types.includes('Files')) event.preventDefault();
  });
  window.addEventListener('drop', (event) => {
    if (event.dataTransfer?.types.includes('Files')) event.preventDefault();
  });
}

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-form]')) {
  // Eigene, übersetzte Prüfung statt der Browser-Meldungen
  form.noValidate = true;

  setupDropzone(form);

  form.addEventListener('input', (event) => {
    const field = event.target as Field;
    if (field.getAttribute('aria-invalid') === 'true') check(form, field);
  });

  form.addEventListener('change', (event) => {
    const field = event.target as Field;
    if (field.type === 'file') return; // eigene Behandlung in setupDropzone
    if (field.getAttribute('aria-invalid') === 'true' || form.dataset.validated) check(form, field);
  });

  form.addEventListener('focusout', (event) => {
    const field = event.target as Field;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
    if (field.type === 'checkbox' || field.type === 'file') return;
    if (field.value.trim() !== '' || form.dataset.validated) check(form, field);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    form.dataset.validated = 'true';
    showSendError(form, false);

    let firstInvalid: Field | undefined;
    for (const field of fieldsOf(form)) {
      if (!check(form, field) && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    setBusy(form, true);
    try {
      await send(form);
      showSuccess(form);
    } catch (error) {
      console.error(error);
      showSendError(form, true);
    } finally {
      setBusy(form, false);
    }
  });
}
