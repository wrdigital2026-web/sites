import { describe, expect, it } from 'vitest';
import { LEGAL } from '../../src/config/legal';
import { releaseBlockers, unlicensedFiles } from '../../src/lib/release';

const nulo = { razaoSocial: null, cnpj: null, endereco: null, contatoPrivacidade: null };

describe('releaseBlockers', () => {
  it('ambiente vazio e dados legais nulos bloqueiam', () => {
    const lista = releaseBlockers({}, nulo).join('\n');
    for (const item of ['CONTACT_TO', 'CONTACT_FROM', 'RESEND_API_KEY', 'razaoSocial', 'cnpj', 'contatoPrivacidade']) {
      expect(lista).toContain(item);
    }
  });

  it('valor só com espaços conta como vazio', () => {
    expect(releaseBlockers({ CONTACT_TO: '  ' }, nulo).join('\n')).toContain('CONTACT_TO');
  });

  it('tudo preenchido libera', () => {
    const env = { CONTACT_TO: 'a@exemplo.com', CONTACT_FROM: 'b@exemplo.com', RESEND_API_KEY: 'chave-de-teste' };
    const legal: typeof LEGAL = { razaoSocial: 'Empresa Teste', cnpj: '00.000.000/0000-00', endereco: null, contatoPrivacidade: 'c@exemplo.com' };
    expect(releaseBlockers(env, legal)).toEqual([]);
  });
});

describe('unlicensedFiles', () => {
  it('lista as duas versões de cada vídeo sem licença', () => {
    expect(unlicensedFiles([
      { id: 'porto', desktop: '/media/porto.mp4', mobile: '/media/porto-mobile.mp4', licensed: false },
      { id: 'navio', desktop: '/media/navio.mp4', mobile: '/media/navio-mobile.mp4', licensed: true },
    ])).toEqual(['/media/porto.mp4', '/media/porto-mobile.mp4']);
  });
});
