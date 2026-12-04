import { readConsent, writeConsent } from '../lib/consent';
import { loadAnalytics, track, type TrackName } from '../lib/analytics';

const banner = document.querySelector<HTMLElement>('[data-consent]')!;
const id = banner.dataset.ga ?? '';
const storage = () => window.localStorage;
let consent = readConsent(storage);

if (consent === 'granted') loadAnalytics(id);
banner.hidden = consent !== null;

function choose(value: 'granted' | 'denied') {
  const revoked = consent === 'granted' && value === 'denied';
  consent = value;
  writeConsent(storage, value);
  banner.hidden = true;
  if (revoked) location.reload();
  else if (value === 'granted') loadAnalytics(id);
}

banner.querySelector('[data-accept]')!.addEventListener('click', () => choose('granted'));
banner.querySelector('[data-refuse]')!.addEventListener('click', () => choose('denied'));

document.addEventListener('click', (event) => {
  const target = event.target as Element;
  if (target.closest('[data-consent-open]')) {
    banner.hidden = false;
    banner.querySelector<HTMLButtonElement>('[data-refuse]')!.focus();
  }
  if (target.closest('[data-whatsapp]')) track('whatsapp_click', { page: location.pathname });
  const path = target.closest<HTMLElement>('[data-path]');
  if (path) track('path_choice', { path: path.dataset.path! });
});

document.addEventListener('almeco:track', (event) => track((event as CustomEvent<{ name: TrackName }>).detail.name));
