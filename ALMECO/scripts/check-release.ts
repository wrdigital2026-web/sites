import { LEGAL } from '../src/config/legal.ts';
import { heroClips } from '../src/config/media.ts';
import { releaseBlockers, unlicensedFiles } from '../src/lib/release.ts';

const semLicenca = unlicensedFiles(heroClips);
if (semLicenca.length > 0) {
  console.warn(`Aviso: vídeos sem licença ficam fora da publicação: ${semLicenca.join(', ')}`);
}

const bloqueios = releaseBlockers(process.env, LEGAL);
if (bloqueios.length > 0) {
  console.error(`Publicação bloqueada:\n- ${bloqueios.join('\n- ')}`);
  process.exit(1);
}
console.log('Nenhum bloqueio de publicação.');
