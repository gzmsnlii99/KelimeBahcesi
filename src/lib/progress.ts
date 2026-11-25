import type { CategoryId } from '../data/categories';
import type { Word, WordLevel } from '../data/words';
import type { WordStat } from '../store/useAppStore';

export type GrowthStage = 0 | 1 | 2 | 3;

/** 0 boş toprak, 1 tohum, 2 filiz, 3 öğrenildi. */
export function getGrowthStage(stat: WordStat | undefined): GrowthStage {
  if (!stat) return 0;
  if (stat.learned || stat.correct >= 3) return 3;
  if (stat.correct === 2) return 2;
  if (stat.correct === 1) return 1;
  return 0;
}

export function stageEmoji(stage: GrowthStage): string {
  switch (stage) {
    case 0:
      return '🟤';
    case 1:
      return '🌱';
    case 2:
      return '🌿';
    case 3:
      return '✨';
  }
}

export function countLearned(stats: WordStat[], profileId: string): number {
  return stats.filter((s) => s.profileId === profileId && s.learned).length;
}

/**
 * Oyna'daki toplam doğru cevap sayısı.
 * Çiftlik ilerlemesi buna bağlı: her doğru cevap sayılır, anında yansır.
 */
export function countCorrectAnswers(stats: WordStat[], profileId: string): number {
  return stats.reduce((total, s) => (s.profileId === profileId ? total + s.correct : total), 0);
}

export function learnedInCategory(
  words: Word[],
  stats: WordStat[],
  profileId: string,
  category: CategoryId,
): { learned: number; total: number } {
  const inCat = words.filter((w) => w.category === category && !w.hidden);
  const learned = inCat.filter((w) =>
    stats.some((s) => s.profileId === profileId && s.wordId === w.id && s.learned),
  ).length;
  return { learned, total: inCat.length };
}

/**
 * Vahşi hayvan ilerlemesi. Çiftlikte besleme açılması buna bağlıdır.
 */
export function learnedWildAnimals(
  words: Word[],
  stats: WordStat[],
  profileId: string,
): { learned: number; total: number } {
  const wild = words.filter((w) => w.wild && !w.hidden);
  const learned = wild.filter((w) =>
    stats.some((s) => s.profileId === profileId && s.wordId === w.id && s.learned),
  ).length;
  return { learned, total: wild.length };
}

/**
 * Seviye 1'in %80'i doğru yapılınca seviye 2, sonra seviye 3 açılır.
 * Kategori seçiliyse yalnızca o kategorilerdeki kelimelere göre değerlendirir.
 */
export function getUnlockedLevel(
  words: Word[],
  stats: WordStat[],
  profileId: string,
  profileMaxLevel: WordLevel,
  categories?: CategoryId[],
): WordLevel {
  const scoped = categories?.length
    ? words.filter((w) => categories.includes(w.category))
    : words;
  const hasSolved = (w: Word) =>
    stats.some(
      (s) => s.profileId === profileId && s.wordId === w.id && (s.learned || s.correct >= 1),
    );

  const level1 = scoped.filter((w) => w.level === 1 && !w.hidden && !w.wild);
  const solved1 = level1.filter(hasSolved).length;
  const ratio1 = level1.length === 0 ? 1 : solved1 / level1.length;

  let unlocked: WordLevel = 1;
  if (ratio1 >= 0.8) {
    unlocked = 2;
    const level2 = scoped.filter((w) => w.level === 2 && !w.hidden && !w.wild);
    const solved2 = level2.filter(hasSolved).length;
    const ratio2 = level2.length === 0 ? 1 : solved2 / level2.length;
    if (ratio2 >= 0.8) unlocked = 3;
  }

  return Math.min(unlocked, profileMaxLevel) as WordLevel;
}

/** 17 normal hayvanın tamamı (profil seviyesindeki) en az bir kez doğru yapıldı mı? */
export function areNormalAnimalsCompleted(
  words: Word[],
  stats: WordStat[],
  profileId: string,
  maxLevel: WordLevel,
): boolean {
  const normalAnimals = words.filter(
    (w) => w.category === 'hayvanlar' && !w.wild && !w.hidden && w.level <= maxLevel,
  );
  if (normalAnimals.length === 0) return false;
  return normalAnimals.every((w) =>
    stats.some((s) => s.profileId === profileId && s.wordId === w.id && s.correct >= 1),
  );
}

/**
 * Öğrenilmemiş ve yanlış yapılan kelimeler daha sık gelir.
 * Önce açık seviyedeki kelimeler.
 */
export function pickWeightedWords(
  words: Word[],
  stats: WordStat[],
  profileId: string,
  count: number,
  options: {
    categories?: CategoryId[];
    maxLevel: WordLevel;
  },
): Word[] {
  const unlocked = getUnlockedLevel(
    words,
    stats,
    profileId,
    options.maxLevel,
    options.categories,
  );
  let pool = words.filter(
    (w) => !w.hidden && w.level <= unlocked && w.level <= options.maxLevel,
  );
  if (options.categories?.length) {
    pool = pool.filter((w) => options.categories!.includes(w.category));
  }
  if (pool.length === 0) return [];

  const weighted = pool.map((w) => {
    const st = stats.find((s) => s.profileId === profileId && s.wordId === w.id);
    let weight = 3;
    if (!st) weight = 5;
    else if (st.learned) weight = 0.5;
    else {
      const failRate = st.attempts === 0 ? 0 : 1 - st.correct / st.attempts;
      weight = (st.correct >= 1 ? 2.5 : 4) + failRate * 4;
    }
    return { word: w, weight };
  });

  const picked: Word[] = [];
  let copy = [...weighted];
  while (picked.length < count && weighted.length > 0) {
    if (copy.length === 0) {
      const lastId = picked[picked.length - 1]?.id;
      const refilled = weighted.filter((x) => x.word.id !== lastId);
      copy = refilled.length > 0 ? refilled : [...weighted];
    }
    const total = copy.reduce((sum, x) => sum + x.weight, 0);
    let r = Math.random() * total;
    let idx = 0;
    for (; idx < copy.length; idx++) {
      r -= copy[idx].weight;
      if (r <= 0) break;
    }
    idx = Math.min(idx, copy.length - 1);
    picked.push(copy[idx].word);
    copy.splice(idx, 1);
  }
  return picked;
}
