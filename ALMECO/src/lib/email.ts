import { services } from '../data/services';
import { validateContact, type ContactData } from './contact-schema';

const oneLine = (value: string) => value.replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, ' ').trim();

export function buildEmail(data: ContactData): { subject: string; text: string; replyTo: string } {
  const service = services.find((s) => s.slug === data.service)?.title ?? (data.service === 'nao-sei' ? 'Não sei' : 'Não informado');
  return {
    subject: `Contato pelo site: ${oneLine(data.name)} (${oneLine(data.company)})`,
    replyTo: data.email,
    text: [
      `Nome: ${oneLine(data.name)}`,
      `Empresa: ${oneLine(data.company)}`,
      `E-mail: ${data.email}`,
      `Telefone: ${oneLine(data.phone)}`,
      `Situação: ${data.profile === 'comecar' ? 'Quero começar' : 'Já opero'}`,
      `Serviço: ${service}`,
      '',
      'Mensagem:',
      data.message || '(sem mensagem)',
    ].join('\n'),
  };
}

export async function handleContact(
  body: Record<string, unknown>,
  deps: { send(mail: ReturnType<typeof buildEmail>): Promise<void>; allow(): boolean },
): Promise<{ status: 200 | 422 | 429 | 502; body: { ok: boolean; errors?: object } }> {
  if (typeof body.website === 'string' && body.website !== '') return { status: 200, body: { ok: true } };
  const result = validateContact(body);
  if (!result.ok) return { status: 422, body: { ok: false, errors: result.errors } };
  if (!deps.allow()) return { status: 429, body: { ok: false } };
  try {
    await deps.send(buildEmail(result.data));
  } catch (error) {
    console.error('Falha ao enviar o contato:', error instanceof Error ? error.message : error);
    return { status: 502, body: { ok: false } };
  }
  return { status: 200, body: { ok: true } };
}
