import type { CategoryId } from '../data/categories';
import { CATEGORIES } from '../data/categories';
import type { Word } from '../data/words';

export function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function parseCategoryParam(raw: string | null): CategoryId[] | undefined {
  if (!raw || raw === 'all') return undefined;
  const found = CATEGORIES.find((c) => c.id === raw);
  return found ? [found.id] : undefined;
}

/** Kolay: başka kategoriden; zor: aynı kategoriden çeldirici. */
export function pickDistractors(
  target: Word,
  pool: Word[],
  count: number,
  hardMode: boolean,
): Word[] {
  const others = pool.filter((w) => w.id !== target.id && !w.hidden);
  const preferred = hardMode
    ? others.filter((w) => w.category === target.category)
    : others.filter((w) => w.category !== target.category);
  const source = preferred.length >= count ? preferred : others;
  return shuffle(source).slice(0, count);
}

/** %100 doğru oturum sayısına göre çeldirici sayısı: 1. başarıda 3, 2.+ başarıda 4. */
export function getDistractorCount(perfectRuns: number, baseCount: number): number {
  if (perfectRuns >= 2) return 4;
  if (perfectRuns === 1) return 3;
  return baseCount;
}

export function pickOpponentCategories(
  correct: CategoryId,
  count: number,
  allowed?: CategoryId[],
): CategoryId[] {
  const all = CATEGORIES.map((c) => c.id).filter((id) => id !== correct);
  const preferred = (allowed?.length ? allowed : all).filter((id) => id !== correct);
  const picked = shuffle(preferred).slice(0, count);
  if (picked.length < count) {
    const rest = shuffle(all.filter((id) => !picked.includes(id)));
    picked.push(...rest.slice(0, count - picked.length));
  }
  return picked;
}

export function pickOpponentCategory(
  correct: CategoryId,
  allowed?: CategoryId[],
): CategoryId {
  return pickOpponentCategories(correct, 1, allowed)[0] ?? 'doga';
}
