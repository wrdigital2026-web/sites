import { validateContact, type FieldName } from '../lib/contact-schema';

const ORDER: FieldName[] = ['name', 'company', 'email', 'phone', 'profile', 'service', 'message', 'privacy'];
const GENERIC = 'Não foi possível enviar agora. O que você digitou foi mantido.';
const LIMIT = 'Muitos envios em pouco tempo. Aguarde alguns minutos ou fale pelo WhatsApp.';

const track = (name: 'form_success' | 'form_error') => document.dispatchEvent(new CustomEvent('almeco:track', { detail: { name } }));

document.querySelectorAll<HTMLFormElement>('form[data-contact]').forEach((form) => {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const alert = form.querySelector<HTMLElement>('.falha')!;
  const message = alert.querySelector<HTMLElement>('[data-falha]')!;
  let sending = false;
  form.noValidate = true;

  const params = new URLSearchParams(location.search);
  const select = form.querySelector<HTMLSelectElement>('select[name="service"]')!;
  const wanted = params.get('servico');
  if (wanted && [...select.options].some((o) => o.value === wanted)) select.value = wanted;
  if (params.has('erro')) alert.hidden = false;

  const controls = (name: string) => [...form.querySelectorAll<HTMLElement>(`[name="${name}"]`)];

  function showErrors(errors: Partial<Record<FieldName, string>>) {
    for (const name of ORDER) {
      const text = errors[name];
      const slot = form.querySelector<HTMLElement>(`#erro-${name}`)!;
      slot.textContent = text ?? '';
      slot.hidden = !text;
      for (const control of controls(name)) {
        if (text) {
          control.setAttribute('aria-invalid', 'true');
          control.setAttribute('aria-describedby', slot.id);
        } else {
          control.removeAttribute('aria-invalid');
          control.removeAttribute('aria-describedby');
        }
      }
    }
    const first = ORDER.find((name) => errors[name]);
    if (first) controls(first)[0]?.focus();
  }

  function setSending(value: boolean) {
    sending = value;
    button.disabled = value;
    button.textContent = value ? 'Enviando…' : 'Enviar';
  }

  function fail(text: string) {
    message.textContent = text;
    alert.hidden = false;
    setSending(false);
    track('form_error');
  }

  window.addEventListener('pageshow', () => setSending(false));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    const body = Object.fromEntries(new FormData(form));
    const result = validateContact(body);
    alert.hidden = true;
    showErrors(result.ok ? {} : result.errors);
    if (!result.ok) return;

    setSending(true);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(20000),
      });
      if (response.ok) {
        track('form_success');
        location.assign('/obrigado/');
      } else if (response.status === 422) {
        const data = await response.json();
        setSending(false);
        showErrors(data.errors ?? {});
      } else {
        fail(response.status === 429 ? LIMIT : GENERIC);
      }
    } catch {
      fail(GENERIC);
    }
  });
});
