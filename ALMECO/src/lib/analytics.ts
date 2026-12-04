export type TrackName = 'whatsapp_click' | 'form_success' | 'form_error' | 'path_choice';

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

export function loadAnalytics(id: string): void {
  if (!id || window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // O gtag.js espera o objeto arguments, não um array.
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.append(script);
}

export function track(name: TrackName, params?: Record<string, string>): void {
  window.gtag?.('event', name, params);
}
