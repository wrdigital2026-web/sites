import { expect, test } from 'vitest';
import { buildEmail } from '../../src/lib/email';

const data = { name: 'Ana\r\nBcc: x@y.com', company: '<b>Ex</b>\nX', email: 'ana@example.com', phone: '11991480203', profile: 'comecar' as const, service: 'exportacao', message: '<script>1</script>' };

test('quebras de linha não chegam ao assunto', () => { expect(buildEmail(data).subject).not.toMatch(/[\r\n]/); });
test('e-mail é só texto, com resposta para o visitante', () => {
  const mail = buildEmail(data);
  expect(mail).not.toHaveProperty('html');
  expect(mail.replyTo).toBe('ana@example.com');
  expect(mail.text).toContain('Gestão de Exportação');
});
