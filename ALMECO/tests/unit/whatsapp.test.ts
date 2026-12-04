import { expect, test } from 'vitest';
import { whatsappUrl } from '../../src/lib/whatsapp';

const msg = (u: string) => new URL(u).searchParams.get('text');

test('usa o número comercial', () => {
  expect(whatsappUrl({ kind: 'start' }).startsWith('https://wa.me/5511991480203?')).toBe(true);
});

test('preenche a mensagem conforme o contexto', () => {
  expect(msg(whatsappUrl({ kind: 'start' }))).toBe('Olá! Quero começar a importar ou exportar.');
  expect(msg(whatsappUrl({ kind: 'operating' }))).toBe('Olá! Já opero no comércio exterior e gostaria de um diagnóstico.');
  expect(msg(whatsappUrl({ kind: 'service', name: 'Gestão de Exportação' }))).toBe('Olá! Quero saber mais sobre Gestão de Exportação.');
  expect(msg(whatsappUrl({ kind: 'general' }))).toBe('Olá! Vim pelo site da Almeco.');
});
