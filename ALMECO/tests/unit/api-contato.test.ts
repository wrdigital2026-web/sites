import { expect, test, vi } from 'vitest';
import { handleContact } from '../../src/lib/email';

const valid = { name: 'Ana', company: 'Ex', email: 'ana@example.com', phone: '11991480203', profile: 'comecar', service: '', message: '', privacy: 'on', website: '' };
const deps = (over = {}) => ({ send: vi.fn(async () => {}), allow: () => true, ...over });

test('válido envia uma vez', async () => {
  const d = deps();
  expect((await handleContact(valid, d)).status).toBe(200);
  expect(d.send).toHaveBeenCalledTimes(1);
});
test('inválido não envia', async () => {
  const d = deps();
  expect((await handleContact({ ...valid, email: 'x' }, d)).status).toBe(422);
  expect(d.send).not.toHaveBeenCalled();
});
test('campo oculto preenchido finge sucesso sem enviar', async () => {
  const d = deps();
  expect((await handleContact({ ...valid, website: 'spam' }, d)).status).toBe(200);
  expect(d.send).not.toHaveBeenCalled();
});
test('acima do limite responde 429', async () => {
  expect((await handleContact(valid, deps({ allow: () => false }))).status).toBe(429);
});
test('falha no envio responde 502', async () => {
  expect((await handleContact(valid, deps({ send: async () => { throw new Error('x'); } }))).status).toBe(502);
});
