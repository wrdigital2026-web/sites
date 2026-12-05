import type { LEGAL } from '../config/legal';
import type { Clip } from '../config/media';

const ENV = ['CONTACT_TO', 'CONTACT_FROM', 'RESEND_API_KEY'];
const DADOS = ['razaoSocial', 'cnpj', 'contatoPrivacidade'] as const;

export function releaseBlockers(env: Record<string, string | undefined>, legal: typeof LEGAL): string[] {
  return [
    ...ENV.filter((name) => !env[name]?.trim()).map((name) => `Variável de ambiente ausente: ${name}`),
    ...DADOS.filter((name) => !legal[name]?.trim()).map((name) => `Dado legal ausente em src/config/legal.ts: ${name}`),
  ];
}

export function unlicensedFiles(clips: Clip[]): string[] {
  return clips.filter((clip) => !clip.licensed).flatMap((clip) => [clip.desktop, clip.mobile]);
}

export function assertReleasable(env: Record<string, string | undefined>, legal: typeof LEGAL): void {
  if (env.VERCEL_ENV !== 'production') return;
  const blockers = releaseBlockers(env, legal);
  if (blockers.length > 0) throw new Error(`Publicação bloqueada:\n- ${blockers.join('\n- ')}`);
}
