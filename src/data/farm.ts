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
  /** Oyna'da kaç doğru cevap yapılınca kilidi açılır. */
  need: number;
  /** Sahnede yatay konum (%). */
  x: number;
  /** Sahnede dikey konum (%). */
  y: number;
  /** Boyut çarpanı. */
  size: number;
  /** Mobil (kare) sahnede konum; yoksa x/y kullanılır. */
  mx?: number;
  my?: number;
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
 * Sıra = kazanma sırası; `need` Oyna'da yapılan doğru cevap sayısıdır.
 */
export const FARM_ANIMALS: FarmAnimal[] = [
  { id: 'tavuk', name: 'Tavuk', emoji: '🐔', home: 'kumes', need: 1, x: 42, y: 60, mx: 39, my: 48, size: 0.95, food: '🌽' },
  { id: 'inek', name: 'İnek', emoji: '🐄', home: 'cayir', need: 3, x: 66, y: 58, mx: 65, my: 47, size: 1.18, food: '🌿' },
  { id: 'koyun', name: 'Koyun', emoji: '🐑', home: 'cayir', need: 5, x: 59, y: 66, mx: 57, my: 58, size: 1.05, food: '🌿' },
  { id: 'at', name: 'At', emoji: '🐴', home: 'ahir', need: 7, x: 18, y: 58, mx: 13, my: 37, size: 1.12, food: '🥕' },
  { id: 'ordek', name: 'Ördek', emoji: '🦆', home: 'gol', need: 9, x: 64, y: 82, mx: 57, my: 76, size: 0.9, food: '🍞' },
  { id: 'horoz', name: 'Horoz', emoji: '🐓', home: 'kumes', need: 11, x: 49, y: 55, mx: 46, my: 40, size: 1, food: '🌾' },
  { id: 'keci', name: 'Keçi', emoji: '🐐', home: 'cayir', need: 13, x: 76, y: 60, mx: 72, my: 61, size: 1, food: '🍃' },
  { id: 'kopek', name: 'Köpek', emoji: '🐕', home: 'avlu', need: 15, x: 27, y: 74, mx: 18, my: 59, size: 0.92, food: '🦴' },
  { id: 'civciv', name: 'Civciv', emoji: '🐤', home: 'kumes', need: 17, x: 46, y: 70, mx: 43, my: 62, size: 0.72, food: '🌽' },
  { id: 'balik', name: 'Balık', emoji: '🐟', home: 'gol', need: 19, x: 74, y: 87, mx: 71, my: 84, size: 0.72, food: '🍞' },
  { id: 'hindi', name: 'Hindi', emoji: '🦃', home: 'kumes', need: 21, x: 56, y: 50, mx: 52, my: 30, size: 0.98, food: '🌾' },
  { id: 'tavsan', name: 'Tavşan', emoji: '🐰', home: 'cayir', need: 23, x: 72, y: 49, mx: 72, my: 36, size: 0.78, food: '🥕' },
  { id: 'ari', name: 'Arı', emoji: '🐝', home: 'kovan', need: 25, x: 93, y: 31, mx: 91, my: 29, size: 0.68, food: '🌸' },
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
