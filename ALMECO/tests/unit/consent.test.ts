import { expect, test } from 'vitest';
import { readConsent, writeConsent } from '../../src/lib/consent';

const memory = (initial: Record<string, string> = {}) => {
  const data = new Map(Object.entries(initial));
  const storage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) } as unknown as Storage;
  return () => storage;
};
const blocked = () => { throw new DOMException('bloqueado', 'SecurityError'); };

test('guarda e lê a escolha', () => {
  const s = memory();
  expect(readConsent(s)).toBeNull();
  writeConsent(s, 'granted');
  expect(readConsent(s)).toBe('granted');
});
test('valor desconhecido não vale como escolha', () => { expect(readConsent(memory({ 'almeco-consent': 'sim' }))).toBeNull(); });
test('armazenamento bloqueado não quebra', () => {
  expect(readConsent(blocked)).toBeNull();
  expect(() => writeConsent(blocked, 'granted')).not.toThrow();
});
