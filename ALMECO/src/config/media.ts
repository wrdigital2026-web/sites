export interface Clip { id: 'porto' | 'navio'; desktop: string; mobile: string; licensed: boolean }

// licensed só vira true com o comprovante da licença comercial guardado (ver VIDEOS.md).
export const heroClips: Clip[] = [
  { id: 'porto', desktop: '/media/porto.mp4', mobile: '/media/porto-mobile.mp4', licensed: false },
  { id: 'navio', desktop: '/media/navio.mp4', mobile: '/media/navio-mobile.mp4', licensed: false },
];
