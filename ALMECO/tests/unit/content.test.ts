import { expect, test } from 'vitest';
import { services } from '../../src/data/services';
import { processSteps, people } from '../../src/data/proof';
import { visibleStats } from '../../src/lib/visible';

test('há os quatro serviços na ordem da spec', () => {
  expect(services.map((s) => s.slug)).toEqual(['importacao', 'exportacao', 'conformidade-regulatoria', 'logistica-aduaneira']);
  expect(services.map((s) => s.title)).toEqual(['Gestão de Importação Direta e Indireta', 'Gestão de Exportação', 'Conformidade Institucional e Regulatória', 'Logística e Operações Aduaneiras']);
});

test('cada serviço tem conteúdo suficiente', () => {
  for (const s of services) {
    expect(s.audience.length).toBeGreaterThanOrEqual(3);
    expect(s.includes.length).toBeGreaterThanOrEqual(3);
    expect(s.faq.length).toBeGreaterThanOrEqual(4);
    expect(s.faq.length).toBeLessThanOrEqual(6);
  }
});

test('número sem valor fica oculto', () => {
  expect(visibleStats([{ label: 'países', value: null }, { label: 'anos', value: '30+' }, { label: 'x', value: '' }])).toEqual([{ label: 'anos', value: '30+' }]);
});

test('etapas e pessoas', () => {
  expect(processSteps).toEqual(['Diagnóstico', 'Planejamento', 'Documentação', 'Embarque', 'Desembaraço', 'Entrega']);
  expect(people.map((p) => p.name)).toEqual(['André Almeida de Menezes Côrtes', 'Fabiana Fernandes Lemes']);
});
