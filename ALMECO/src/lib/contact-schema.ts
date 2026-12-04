import { services } from '../data/services';

export type FieldName = 'name' | 'company' | 'email' | 'phone' | 'profile' | 'service' | 'message' | 'privacy';
export interface ContactData { name: string; company: string; email: string; phone: string; profile: 'comecar' | 'ja-opero'; service: string; message: string }
export type ContactResult = { ok: true; data: ContactData } | { ok: false; errors: Partial<Record<FieldName, string>> };

const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/;
const PHONE_CHARS = /^\+?[\d\s().-]+$/;

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export function validateContact(input: Record<string, unknown>): ContactResult {
  const name = text(input.name);
  const company = text(input.company);
  const email = text(input.email);
  const phone = text(input.phone);
  const profile = text(input.profile);
  const service = text(input.service);
  const message = text(input.message);
  const errors: Partial<Record<FieldName, string>> = {};

  if (name.length < 2 || name.length > 120) errors.name = 'Informe o seu nome.';
  if (company.length < 2 || company.length > 120) errors.company = 'Informe o nome da empresa.';
  if (email.length > 200 || !EMAIL.test(email)) errors.email = 'Informe um e-mail válido, como nome@empresa.com.br.';
  const digits = phone.replace(/\D/g, '').length;
  if (!PHONE_CHARS.test(phone) || digits < 10 || digits > 15) errors.phone = 'Informe o telefone com DDD, como (11) 90000-0000.';
  if (profile !== 'comecar' && profile !== 'ja-opero') errors.profile = 'Escolha a situação da sua empresa.';
  if (service !== '' && service !== 'nao-sei' && !services.some((s) => s.slug === service)) errors.service = 'Escolha um serviço da lista.';
  if (message.length > 2000) errors.message = 'A mensagem pode ter até 2.000 caracteres.';
  if (input.privacy !== 'on' && input.privacy !== true) errors.privacy = 'Confirme que leu a política de privacidade.';

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: { name, company, email, phone, profile: profile as ContactData['profile'], service, message } };
}
