import { expect, test } from 'vitest';
import { validateContact } from '../../src/lib/contact-schema';

const valid = { name: 'Ana', company: 'Ex', email: 'ana@example.com', phone: '(11) 99148-0203', profile: 'comecar', service: '', message: '', privacy: 'on' };

test.each(['(11) 99148-0203', '+55 11 99148-0203', '11991480203', '+1 212 555 0100'])('aceita telefone %s', (phone) => {
  expect(validateContact({ ...valid, phone }).ok).toBe(true);
});
test.each(['', 'abcdefghij', '12345', 'ligue 11991480203'])('recusa telefone "%s"', (phone) => {
  expect(validateContact({ ...valid, phone })).toMatchObject({ ok: false, errors: { phone: expect.any(String) } });
});
test('envio vazio aponta cada campo obrigatório', () => {
  const bad = validateContact({});
  expect(bad.ok === false && Object.keys(bad.errors).sort()).toEqual(['company', 'email', 'name', 'phone', 'privacy', 'profile']);
});
test('recusa valores fora das regras', () => {
  for (const patch of [{ name: ' A ' }, { email: 'ana@' }, { service: 'outro' }, { message: 'x'.repeat(2001) }, { name: 123 }, { profile: 'x' }]) {
    expect(validateContact({ ...valid, ...patch }).ok, JSON.stringify(patch).slice(0, 60)).toBe(false);
  }
});
test('apara os valores e aceita serviço conhecido', () => {
  expect(validateContact({ ...valid, name: '  Ana  ', service: 'nao-sei' })).toMatchObject({ ok: true, data: { name: 'Ana', service: 'nao-sei' } });
  expect(validateContact({ ...valid, service: 'exportacao' }).ok).toBe(true);
});
