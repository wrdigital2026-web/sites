import { SITE } from '../config/site';

export type WhatsAppContext =
  | { kind: 'start' }
  | { kind: 'operating' }
  | { kind: 'service'; name: string }
  | { kind: 'general' };

function message(context: WhatsAppContext): string {
  switch (context.kind) {
    case 'start': return 'Olá! Quero começar a importar ou exportar.';
    case 'operating': return 'Olá! Já opero no comércio exterior e gostaria de um diagnóstico.';
    case 'service': return `Olá! Quero saber mais sobre ${context.name}.`;
    case 'general': return 'Olá! Vim pelo site da Almeco.';
  }
}

export function whatsappUrl(context: WhatsAppContext): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message(context))}`;
}
