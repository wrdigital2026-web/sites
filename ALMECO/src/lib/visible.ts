import type { Stat } from '../data/proof';

export function visibleStats(list: Stat[]): (Stat & { value: string })[] {
  return list.filter((s): s is Stat & { value: string } => Boolean(s.value));
}
