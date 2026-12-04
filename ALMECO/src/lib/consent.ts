export type Consent = 'granted' | 'denied' | null;
const KEY = 'almeco-consent';

export function readConsent(storage: () => Storage): Consent {
  try {
    const value = storage().getItem(KEY);
    return value === 'granted' || value === 'denied' ? value : null;
  } catch {
    return null;
  }
}

export function writeConsent(storage: () => Storage, value: 'granted' | 'denied'): void {
  try {
    storage().setItem(KEY, value);
  } catch {
    // Navegador com armazenamento bloqueado: a escolha vale só para esta página.
  }
}
