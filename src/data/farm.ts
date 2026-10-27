/** Çiftlik: hayvanlar, yuvaları ve sahne yerleşimleri. */

export type FarmHomeId = 'ahir' | 'kumes' | 'gol' | 'cayir' | 'avlu' | 'kovan';

export interface FarmHome {
  id: FarmHomeId;
  name: string;
  emoji: string;
}

export interface FarmAnimal {
  id: string;
  name: string;
  emoji: string;
  home: FarmHomeId;
  /** Kaç kelime öğrenilince kilidi açılır. */
  need: number;
  /** Sahnede yatay konum (%). */
  x: number;
  /** Sahnede dikey konum (%). */
  y: number;
  /** Boyut çarpanı. */
  size: number;
  /** Beslerken gösterilen yiyecek. */
  food: string;
}

export const FARM_HOMES: FarmHome[] = [
  { id: 'ahir', name: 'Ahır', emoji: '🛖' },
  { id: 'kumes', name: 'Kümes', emoji: '🐔' },
  { id: 'gol', name: 'Göl', emoji: '💧' },
  { id: 'cayir', name: 'Çayır', emoji: '🌾' },
  { id: 'avlu', name: 'Avlu', emoji: '🏡' },
  { id: 'kovan', name: 'Kovan', emoji: '🍯' },
];

/**
 * Çocukların tanıdığı çiftlik hayvanları.
 * Sıra = kazanma sırası; `need` öğrenilen kelime sayısına göre artar.
 */
export const FARM_ANIMALS: FarmAnimal[] = [
  { id: 'tavuk', name: 'Tavuk', emoji: '🐔', home: 'kumes', need: 1, x: 67, y: 55, size: 1, food: '🌽' },
  { id: 'inek', name: 'İnek', emoji: '🐄', home: 'cayir', need: 3, x: 44, y: 68, size: 1.25, food: '🌿' },
  { id: 'koyun', name: 'Koyun', emoji: '🐑', home: 'cayir', need: 5, x: 56, y: 74, size: 1.15, food: '🌿' },
  { id: 'at', name: 'At', emoji: '🐴', home: 'ahir', need: 7, x: 14, y: 67, size: 1.2, food: '🥕' },
  { id: 'ordek', name: 'Ördek', emoji: '🦆', home: 'gol', need: 9, x: 24, y: 80, size: 0.95, food: '🍞' },
  { id: 'horoz', name: 'Horoz', emoji: '🐓', home: 'kumes', need: 11, x: 82, y: 61, size: 1, food: '🌾' },
  { id: 'keci', name: 'Keçi', emoji: '🐐', home: 'cayir', need: 13, x: 66, y: 69, size: 1.05, food: '🍃' },
  { id: 'kopek', name: 'Köpek', emoji: '🐕', home: 'avlu', need: 15, x: 89, y: 74, size: 0.95, food: '🦴' },
  { id: 'civciv', name: 'Civciv', emoji: '🐤', home: 'kumes', need: 17, x: 74, y: 58, size: 0.75, food: '🌽' },
  { id: 'balik', name: 'Balık', emoji: '🐟', home: 'gol', need: 19, x: 39, y: 86, size: 0.85, food: '🍞' },
  { id: 'hindi', name: 'Hindi', emoji: '🦃', home: 'kumes', need: 21, x: 89, y: 55, size: 1, food: '🌾' },
  { id: 'tavsan', name: 'Tavşan', emoji: '🐰', home: 'cayir', need: 23, x: 59, y: 61, size: 0.85, food: '🥕' },
  { id: 'ari', name: 'Arı', emoji: '🐝', home: 'kovan', need: 25, x: 94, y: 43, size: 0.7, food: '🌸' },
];

export const FARM_ANIMAL_COUNT = FARM_ANIMALS.length;

/** En son kazanılan hayvanın gerektirdiği kelime sayısı. */
export const FARM_LAST_NEED = Math.max(...FARM_ANIMALS.map((a) => a.need));

export const FARM_HOME_BY_ID: Record<FarmHomeId, FarmHome> = Object.fromEntries(
  FARM_HOMES.map((h) => [h.id, h]),
) as Record<FarmHomeId, FarmHome>;

/** Hayvanın yuvasına göre kısa açıklama (çocuğa söylenir). */
export function homeSentence(animal: FarmAnimal): string {
  switch (animal.home) {
    case 'ahir':
      return `${animal.name} ahıra gitti!`;
    case 'kumes':
      return `${animal.name} kümesine gitti!`;
    case 'gol':
      return `${animal.name} göle gitti!`;
    case 'cayir':
      return `${animal.name} çayıra gitti!`;
    case 'avlu':
      return `${animal.name} avluya gitti!`;
    case 'kovan':
      return `${animal.name} kovanına gitti!`;
    default:
      return `${animal.name} yuvasına gitti!`;
  }
}
