import { expect, test } from 'vitest';
import { createRateLimiter } from '../../src/lib/rate-limit';

test('limita por chave dentro da janela', () => {
  const allow = createRateLimiter({ max: 2, windowMs: 1000 });
  expect([allow('a', 0), allow('a', 1), allow('a', 2), allow('b', 2), allow('a', 1500)]).toEqual([true, true, false, true, true]);
});
