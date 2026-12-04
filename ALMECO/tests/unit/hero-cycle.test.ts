import { expect, test } from 'vitest';
import { heroClips } from '../../src/config/media';
import { FADE_MS, HOLD_MS, nextIndex, selectClips } from '../../src/lib/hero-cycle';

const base = { production: false, mobile: false, reducedMotion: false };

test('tempos da spec', () => { expect([HOLD_MS, FADE_MS]).toEqual([7000, 1500]); });
test('computador usa os dois clipes', () => { expect(selectClips(heroClips, base).map((c) => c.id)).toEqual(['porto', 'navio']); });
test('celular usa só o primeiro', () => { expect(selectClips(heroClips, { ...base, mobile: true }).map((c) => c.id)).toEqual(['porto']); });
test('reduzir movimento não usa vídeo', () => { expect(selectClips(heroClips, { ...base, reducedMotion: true })).toEqual([]); });
test('produção exclui vídeo sem licença', () => { expect(selectClips(heroClips, { ...base, production: true })).toEqual([]); });
test('ciclo pula clipes com falha', () => {
  expect(nextIndex(0, 2, new Set())).toBe(1);
  expect(nextIndex(0, 2, new Set([1]))).toBe(0);
  expect(nextIndex(0, 2, new Set([0, 1]))).toBeNull();
});
