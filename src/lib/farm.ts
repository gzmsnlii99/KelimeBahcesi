import { FARM_ANIMALS, type FarmAnimal } from '../data/farm';
import type { FarmState } from '../store/useAppStore';

export type FarmStage = 'collect' | 'feed' | 'hunger';

export interface FarmAnimalStatus extends FarmAnimal {
  unlocked: boolean;
  placed: boolean;
  fed: boolean;
  /** 0 (aç) – 100 (tok). */
  fullness: number;
}

/** Oyunun aşaması: hayvan toplama → besleme → açlık göstergesi. */
export function getFarmStage(farm: FarmState, allUnlocked: boolean, allPlaced: boolean): FarmStage {
  if (farm.hungerStage) return 'hunger';
  if (allUnlocked && allPlaced) return 'feed';
  return 'collect';
}

export function getAnimalStatuses(farm: FarmState, progress: number): FarmAnimalStatus[] {
  return FARM_ANIMALS.map((animal) => ({
    ...animal,
    unlocked: progress >= animal.need,
    placed: farm.placed.includes(animal.id),
    fed: farm.fed.includes(animal.id),
    fullness: farm.hunger[animal.id] ?? 100,
  }));
}

/** Sims'teki ihtiyaç çubuğu gibi: tok → yeşil, aç → sarı/kırmızı. */
export function fullnessColor(fullness: number): string {
  const f = Math.max(0, Math.min(100, fullness));
  const hue = Math.round((f / 100) * 118); // 0 kırmızı, 118 yeşil
  return `hsl(${hue} 72% 46%)`;
}

export function isHungry(fullness: number): boolean {
  return fullness < 55;
}
