// Só entra aqui o que o cliente confirmou. Dado ausente fica null ou vazio, e o bloco some do site.
export interface Stat { label: string; value: string | null }
export interface Person { name: string; role: string | null; bio: string | null; photo: string | null }

export const stats: Stat[] = [
  { label: 'anos de experiência', value: '30+' },
  { label: 'processos realizados', value: null },
  { label: 'clientes atendidos', value: null },
  { label: 'países', value: null },
];

export const segments: string[] = [];
export const certifications: string[] = [];
export const timeline: { year: string; text: string }[] = [];

export const people: Person[] = [
  { name: 'André Almeida de Menezes Côrtes', role: null, bio: null, photo: null },
  { name: 'Fabiana Fernandes Lemes', role: null, bio: null, photo: null },
];

export const processSteps: string[] = ['Diagnóstico', 'Planejamento', 'Documentação', 'Embarque', 'Desembaraço', 'Entrega'];
