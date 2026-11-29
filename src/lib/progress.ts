import type { CategoryId, FoodSubcategoryId } from '../data/categories';
import {
  getProduceGroup,
  getWordSubCategory,
  type Word,
  type WordLevel,
} from '../data/words';
import type { Session, WordStat } from '../store/useAppStore';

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

/** Meyveler (profil seviyesindeki) en az bir kez doğru yapıldı mı? */
export function areFruitsCompleted(
  words: Word[],
  stats: WordStat[],
  profileId: string,
  maxLevel: WordLevel,
): boolean {
  const fruits = words.filter(
    (w) => getProduceGroup(w) === 'fruit' && !w.hidden && w.level <= maxLevel,
  );
  if (fruits.length === 0) return true;
  return fruits.every((w) =>
    stats.some((s) => s.profileId === profileId && s.wordId === w.id && s.correct >= 1),
  );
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
  subCategory?: FoodSubcategoryId,
): WordLevel {
  let scoped = categories?.length
    ? words.filter((w) => categories.includes(w.category))
    : words;
  if (subCategory) {
    scoped = scoped.filter((w) => getWordSubCategory(w) === subCategory);
  }
  if (subCategory === 'meyve-sebze') {
    const fruitsDone = areFruitsCompleted(words, stats, profileId, profileMaxLevel);
    scoped = scoped.filter(
      (w) => getProduceGroup(w) === (fruitsDone ? 'vegetable' : 'fruit'),
    );
  }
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
 * Yanlış yapılan kelimeler hem sonraki oyunlarda daha ağır basar hem oyun içinde tekrarlanır.
 */
export function pickWeightedWords(
  words: Word[],
  stats: WordStat[],
  profileId: string,
  count: number,
  options: {
    categories?: CategoryId[];
    subCategory?: FoodSubcategoryId;
    maxLevel: WordLevel;
    recentSessions?: Session[];
  },
): Word[] {
  const unlocked = getUnlockedLevel(
    words,
    stats,
    profileId,
    options.maxLevel,
    options.categories,
    options.subCategory,
  );
  let pool = words.filter(
    (w) => !w.hidden && w.level <= unlocked && w.level <= options.maxLevel,
  );
  if (options.categories?.length) {
    pool = pool.filter((w) => options.categories!.includes(w.category));
  }
  if (options.subCategory) {
    pool = pool.filter((w) => getWordSubCategory(w) === options.subCategory);
  }
  const fruitsDone =
    options.subCategory === 'meyve-sebze'
      ? areFruitsCompleted(words, stats, profileId, options.maxLevel)
      : false;
  if (options.subCategory === 'meyve-sebze' && !fruitsDone) {
    pool = pool.filter((w) => getProduceGroup(w) === 'fruit');
  }
  if (pool.length === 0) return [];

  const recentMistakesByWord = new Map<string, number>();
  const recent = (options.recentSessions ?? [])
    .filter((s) => s.profileId === profileId)
    .slice(-3);
  for (const sess of recent) {
    for (const item of sess.wrongWords ?? []) {
      recentMistakesByWord.set(
        item.wordId,
        (recentMistakesByWord.get(item.wordId) ?? 0) + item.mistakes,
      );
    }
  }

  const maxSlotsPerWord = Math.max(1, Math.min(3, Math.floor(count / 4) || 1));

  const weighted = pool.map((w) => {
    const st = stats.find((s) => s.profileId === profileId && s.wordId === w.id);
    const wrongCount = st ? Math.max(0, st.attempts - st.correct) : 0;
    const failRate = st && st.attempts > 0 ? wrongCount / st.attempts : 0;
    const recentMistakes = recentMistakesByWord.get(w.id) ?? 0;

    let weight = 3;
    if (recentMistakes > 0 || (wrongCount > 0 && !st?.learned)) {
      weight = 6 + wrongCount * 3 + recentMistakes * 5 + failRate * 6;
    } else if (!st) {
      weight = 5;
    } else if (st.learned) {
      weight = wrongCount > 0 ? 1.2 : 0.5;
    } else {
      weight = st.correct >= 1 ? 2.5 : 4;
    }

    // Meyveler tamamlandıktan sonra sebzeler öne çıkar (meyveler düşük ağırlıkta destek olarak kalır).
    if (options.subCategory === 'meyve-sebze' && fruitsDone) {
      const group = getProduceGroup(w);
      if (group === 'vegetable') {
        weight *= !st || st.correct < 1 ? 4.5 : 1.6;
      } else if (group === 'fruit') {
        weight *= 0.25;
      }
    }

    let slots = 1;
    if (recentMistakes >= 2 || (wrongCount >= 2 && failRate >= 0.35)) {
      slots = Math.min(3, maxSlotsPerWord);
    } else if (recentMistakes >= 1 || (wrongCount >= 1 && !st?.learned)) {
      slots = Math.min(2, maxSlotsPerWord);
    }

    return { word: w, weight, slots };
  });

  const ticketPool: Array<{ word: Word; weight: number }> = [];
  for (const item of weighted) {
    for (let s = 0; s < item.slots; s += 1) {
      ticketPool.push({ word: item.word, weight: item.weight });
    }
  }

  const picked: Word[] = [];
  let copy = [...ticketPool];
  while (picked.length < count && ticketPool.length > 0) {
    if (copy.length === 0) {
      copy = [...ticketPool];
    }
    const recentIds = new Set(picked.slice(-2).map((w) => w.id));
    const lastId = picked[picked.length - 1]?.id;
    let eligible = copy.filter((x) => !recentIds.has(x.word.id));
    if (eligible.length === 0) {
      eligible = copy.filter((x) => x.word.id !== lastId);
    }
    if (eligible.length === 0) {
      eligible = copy;
    }

    const total = eligible.reduce((sum, x) => sum + x.weight, 0);
    let r = Math.random() * total;
    let chosen = eligible[eligible.length - 1]!;
    for (const candidate of eligible) {
      r -= candidate.weight;
      if (r <= 0) {
        chosen = candidate;
        break;
      }
    }
    picked.push(chosen.word);
    const removeIdx = copy.indexOf(chosen);
    if (removeIdx >= 0) copy.splice(removeIdx, 1);
  }
  return picked;
}
