import type { Word } from './words';
import type { WordStat } from '../store/useAppStore';

export const ORCHARD_PLOT_COUNT = 8;

/** 0: boş tarla, 1: tohum, 2: filiz, 3: fide, 4: hasata hazır meyve/sebze */
export type PlotStage = 0 | 1 | 2 | 3 | 4;

export interface OrchardPlot {
  index: number;
  wordId: string | null;
  stage: PlotStage;
}

export interface OrchardState {
  plots: OrchardPlot[];
  harvestedTotal: number;
}

export const ORCHARD_STAGE_LABELS: Record<PlotStage, string> = {
  0: 'Boş toprak',
  1: 'Tohum ekildi',
  2: 'Filizlendi',
  3: 'Büyüyor',
  4: 'Hasata hazır!',
};

/** 8 parsellik boş tarla dizisi üretir. */
export function createEmptyOrchardPlots(): OrchardPlot[] {
  return Array.from({ length: ORCHARD_PLOT_COUNT }, (_, index) => ({
    index,
    wordId: null,
    stage: 0,
  }));
}

export function emptyOrchard(): OrchardState {
  return {
    plots: createEmptyOrchardPlots(),
    harvestedTotal: 0,
  };
}

/** Kaydedilmiş tarla parsellerini her zaman geçerli 8 parsele normalize eder. */
export function normalizeOrchardPlots(plots?: OrchardPlot[]): OrchardPlot[] {
  const base = createEmptyOrchardPlots();
  if (!plots?.length) return base;
  for (let i = 0; i < ORCHARD_PLOT_COUNT; i += 1) {
    const found = plots.find((p) => p.index === i);
    if (found && found.wordId && found.stage >= 1 && found.stage <= 4) {
      base[i] = { index: i, wordId: found.wordId, stage: found.stage };
    }
  }
  return base;
}

/** Meyve Bahçesi tohumluğunda gösterilecek meyve ve sebzeler (kolaydan zora). */
export function getOrchardSeedWords(words: Word[]): Word[] {
  return words
    .filter(
      (w) =>
        !w.hidden &&
        (w.subCategory === 'meyveler' || w.subCategory === 'sebzeler'),
    )
    .sort((a, b) => a.level - b.level);
}

/** Çocuğun kelime bilgisine göre kilidi açılmış (doğru bilinen) tohum id'leri. */
export function getUnlockedSeedIds(
  seedWords: Word[],
  wordStats: WordStat[],
  profileId: string,
): Set<string> {
  const known = new Set<string>();
  for (const w of seedWords) {
    const stat = wordStats.find(
      (s) => s.profileId === profileId && s.wordId === w.id,
    );
    if (stat && stat.correct >= 1) {
      known.add(w.id);
    }
  }
  return known;
}
