import type { Clip } from '../config/media';
import { HOLD_MS, FADE_MS, nextIndex, selectClips } from '../lib/hero-cycle';

const root = document.querySelector<HTMLElement>('[data-hero]');
if (root) start(root);

function start(hero: HTMLElement) {
  const mobile = window.matchMedia('(max-width: 48rem)').matches;
  const clips = selectClips(JSON.parse(hero.dataset.clips!) as Clip[], {
    production: hero.dataset.production === 'true',
    mobile,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  });
  if (clips.length === 0) return;

  const button = hero.querySelector<HTMLButtonElement>('.pausa')!;
  const failed = new Set<number>();
  let current = 0;
  let paused = false;
  let timer: number | undefined;

  const videos = clips.map((_, i) => {
    const video = document.createElement('video');
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = 'none';
    video.addEventListener('error', () => fail(i));
    hero.querySelector('.videos')!.append(video);
    return video;
  });

  function schedule() {
    window.clearTimeout(timer);
    if (paused) return;
    timer = window.setTimeout(() => {
      const next = nextIndex(current, clips.length, failed);
      if (next !== null && next !== current) show(next);
    }, HOLD_MS);
  }

  function show(index: number) {
    current = index;
    hero.dataset.atual = clips[index].id;
    const video = videos[index];
    if (!video.getAttribute('src')) video.src = mobile ? clips[index].mobile : clips[index].desktop;
    video.play().then(() => {
      if (current !== index) return;
      videos.forEach((other, i) => {
        other.classList.toggle('ativo', i === index);
        if (i !== index) window.setTimeout(() => { if (current !== i) other.pause(); }, FADE_MS);
      });
      if (paused) video.pause();
      schedule();
    }).catch((error) => failUnlessAborted(index, error));
  }

  // pause() durante o carregamento rejeita o play() com AbortError: o clipe continua bom.
  function failUnlessAborted(index: number, error: unknown) {
    if ((error as Error | undefined)?.name !== 'AbortError') fail(index);
  }

  function fail(index: number) {
    if (failed.has(index)) return;
    failed.add(index);
    videos[index].classList.remove('ativo');
    if (index !== current) return;
    const next = nextIndex(index, clips.length, failed);
    if (next === null) {
      window.clearTimeout(timer);
      button.hidden = true;
    } else {
      show(next);
    }
  }

  button.hidden = false;
  button.addEventListener('click', () => {
    paused = !paused;
    button.textContent = paused ? 'Retomar vídeo' : 'Pausar vídeo';
    if (paused) {
      window.clearTimeout(timer);
      videos.forEach((v) => v.pause());
    } else {
      const index = current;
      videos[index].play().then(schedule).catch((error) => failUnlessAborted(index, error));
    }
  });

  show(0);
}
