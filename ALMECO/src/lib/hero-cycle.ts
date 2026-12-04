import type { Clip } from '../config/media';

export const HOLD_MS = 7000;
export const FADE_MS = 1500;

export function selectClips(clips: Clip[], o: { production: boolean; mobile: boolean; reducedMotion: boolean }): Clip[] {
  if (o.reducedMotion) return [];
  const allowed = o.production ? clips.filter((c) => c.licensed) : clips;
  return o.mobile ? allowed.slice(0, 1) : allowed;
}

export function nextIndex(current: number, total: number, failed: Set<number>): number | null {
  for (let step = 1; step <= total; step++) {
    const candidate = (current + step) % total;
    if (!failed.has(candidate)) return candidate;
  }
  return null;
}
