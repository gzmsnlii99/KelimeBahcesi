/** Çiftlik: hayvanlar, yuvaları ve sahne yerleşimleri. */

export type FarmHomeId =
  | 'ahir'
  | 'tavla'
  | 'kumes'
  | 'agil'
  | 'kecievi'
  | 'kulube'
  | 'yuva'
  | 'gol'
  | 'kovan';

export type FarmHomeArt =
  | 'barn'
  | 'stable'
  | 'coop'
  | 'pen'
  | 'goatshed'
  | 'kennel'
  | 'burrow'
  | 'pond'
  | 'hive';

export interface FarmHome {
  id: FarmHomeId;
  /** Uzun ad: "Keçi Kulübesi". */
  name: string;
  /** Tabelada yazan kısa ad. */
  sign: string;
  emoji: string;
  /** "ahıra", "kümesine" — cümle içinde kullanılır. */
  destination: string;
  art: FarmHomeArt;
  /** Yapının sahnedeki kutusu (yüzde). */
  x: number;
  y: number;
  w: number;
  /** Mobil kutu. */
  mx: number;
  my: number;
  mw: number;
  /** Tabelanın sahne konumu. */
  sx: number;
  sy: number;
  msx: number;
  msy: number;
  /** Hayvanların toplandığı nokta (yuvanın önü). */
  ax: number;
  ay: number;
  max: number;
  may: number;
  tone: string;
}

export const FARM_HOMES: FarmHome[] = [
  {
    id: 'ahir',
    name: 'Ahır',
    sign: 'Ahır',
    emoji: '🛖',
    destination: 'ahıra',
    art: 'barn',
    x: 1.5,
    y: 18,
    w: 23,
    mx: 1.5,
    my: 20,
    mw: 28,
    sx: 13,
    sy: 18.6,
    msx: 15.5,
    msy: 19.6,
    ax: 12,
    ay: 55,
    max: 13.5,
    may: 47,
    tone: '#c98f4e',
  },
  {
    id: 'tavla',
    name: 'At Tavlası',
    sign: 'Tavla',
    emoji: '🐴',
    destination: 'tavlasına',
    art: 'stable',
    x: 27.5,
    y: 26,
    w: 15.5,
    mx: 31,
    my: 23,
    mw: 19,
    sx: 35.2,
    sy: 26.2,
    msx: 40.5,
    msy: 22.4,
    ax: 35,
    ay: 52,
    max: 40,
    may: 45,
    tone: '#b07a45',
  },
  {
    id: 'kumes',
    name: 'Kümes',
    sign: 'Kümes',
    emoji: '🐔',
    destination: 'kümesine',
    art: 'coop',
    x: 45.5,
    y: 27,
    w: 13,
    mx: 51,
    my: 21,
    mw: 16.5,
    sx: 52,
    sy: 27,
    msx: 59.3,
    msy: 20.3,
    ax: 51,
    ay: 51,
    max: 58,
    may: 40,
    tone: '#c98f4e',
  },
  {
    id: 'kecievi',
    name: 'Keçi Kulübesi',
    sign: 'Keçi Evi',
    emoji: '🐐',
    destination: 'kulübesine',
    art: 'goatshed',
    x: 61.5,
    y: 21,
    w: 14,
    mx: 69,
    my: 21.5,
    mw: 16,
    sx: 68.5,
    sy: 24,
    msx: 77,
    msy: 22.3,
    ax: 67.5,
    ay: 47,
    max: 76,
    may: 44,
    tone: '#9c7b4e',
  },
  {
    id: 'kovan',
    name: 'Arı Kovanı',
    sign: 'Kovan',
    emoji: '🍯',
    destination: 'kovanına',
    art: 'hive',
    x: 88.5,
    y: 16,
    w: 6.5,
    mx: 88,
    my: 39,
    mw: 7,
    sx: 85.5,
    sy: 31,
    msx: 91.5,
    msy: 36.5,
    ax: 91,
    ay: 37,
    max: 92,
    may: 39,
    tone: '#e8a72f',
  },
  {
    id: 'agil',
    name: 'Koyun Ağılı',
    sign: 'Ağıl',
    emoji: '🐑',
    destination: 'ağılına',
    art: 'pen',
    x: 3.5,
    y: 59,
    w: 23,
    mx: 3,
    my: 51,
    mw: 27,
    sx: 14,
    sy: 56.5,
    msx: 23,
    msy: 49,
    ax: 16,
    ay: 76,
    max: 16,
    may: 70,
    tone: '#8ecf6f',
  },
  {
    id: 'kulube',
    name: 'Köpek Kulübesi',
    sign: 'Kulübe',
    emoji: '🐕',
    destination: 'kulübesine',
    art: 'kennel',
    x: 33,
    y: 61,
    w: 10.5,
    mx: 33,
    my: 62,
    mw: 13,
    sx: 38,
    sy: 58.8,
    msx: 39.5,
    msy: 60,
    ax: 38,
    ay: 77,
    max: 39,
    may: 66,
    tone: '#d98a5b',
  },
  {
    id: 'yuva',
    name: 'Tavşan Yuvası',
    sign: 'Tavşan Yuvası',
    emoji: '🐰',
    destination: 'yuvasına',
    art: 'burrow',
    x: 53.5,
    y: 69,
    w: 11,
    mx: 49,
    my: 55,
    mw: 12.5,
    sx: 59,
    sy: 66.8,
    msx: 55.3,
    msy: 52.5,
    ax: 59,
    ay: 81,
    max: 55,
    may: 66,
    tone: '#b98f6a',
  },
  {
    id: 'gol',
    name: 'Göl',
    sign: 'Göl',
    emoji: '💧',
    destination: 'göle',
    art: 'pond',
    x: 68,
    y: 59.5,
    w: 26.5,
    mx: 58,
    my: 72,
    mw: 31,
    sx: 90,
    sy: 57,
    msx: 72,
    msy: 69.5,
    ax: 73,
    ay: 75,
    max: 70,
    may: 79,
    tone: '#5aa9d6',
  },
];

/**
 * Çocukların tanıdığı çiftlik hayvanları.
 * Sıra = kazanma sırası; `need` Oyna'da yapılan doğru cevap sayısıdır.
 * `ox/oy`: yuvanın toplanma noktasına göre kayma (yüzde).
 */
export const FARM_ANIMALS: FarmAnimal[] = [
  { id: 'tavuk', name: 'Tavuk', emoji: '🐔', home: 'kumes', need: 1, size: 0.92, food: '🌽', ox: -4.5, oy: 1.5, mox: -4, moy: 3.5 },
  { id: 'inek', name: 'İnek', emoji: '🐄', home: 'ahir', need: 3, size: 1.15, food: '🌿', ox: 0.5, oy: 1, mox: -4.5, moy: 1 },
  { id: 'koyun', name: 'Koyun', emoji: '🐑', home: 'agil', need: 5, size: 1.02, food: '🌿', ox: 1, oy: 0.5, mox: 1, moy: 1 },
  { id: 'at', name: 'At', emoji: '🐴', home: 'tavla', need: 7, size: 1.12, food: '🥕', ox: -6, oy: 0.5, mox: -6, moy: 0.5 },
  { id: 'ordek', name: 'Ördek', emoji: '🦆', home: 'gol', need: 9, size: 0.85, food: '🍞', ox: -3, oy: 0.5, mox: -2, moy: 1 },
  { id: 'horoz', name: 'Horoz', emoji: '🐓', home: 'kumes', need: 11, size: 0.95, food: '🌾', ox: 1.5, oy: -1.5, mox: 1, moy: 0.5 },
  { id: 'keci', name: 'Keçi', emoji: '🐐', home: 'kecievi', need: 13, size: 0.98, food: '🍃', ox: -1, oy: 0.5, mox: -1, moy: 1 },
  { id: 'kopek', name: 'Köpek', emoji: '🐕', home: 'kulube', need: 15, size: 0.88, food: '🦴', ox: 0.5, oy: 0.5, mox: 0.5, moy: 1.5 },
  { id: 'civciv', name: 'Civciv', emoji: '🐤', home: 'kumes', need: 17, size: 0.66, food: '🌽', ox: -5.5, oy: 4.5, mox: -5, moy: 4.5 },
  { id: 'balik', name: 'Balık', emoji: '🐟', home: 'gol', need: 19, size: 0.64, food: '🍞', ox: 13, oy: 7, mox: 10, moy: 5 },
  { id: 'hindi', name: 'Hindi', emoji: '🦃', home: 'kumes', need: 21, size: 0.9, food: '🌾', ox: 5, oy: 2.5, mox: 4, moy: 3 },
  { id: 'tavsan', name: 'Tavşan', emoji: '🐰', home: 'yuva', need: 23, size: 0.7, food: '🥕', ox: 0.5, oy: 2, mox: -1, moy: 1.5 },
  { id: 'ari', name: 'Arı', emoji: '🐝', home: 'kovan', need: 25, size: 0.62, food: '🌸', ox: 0, oy: 1.5, mox: 0, moy: 13 },
];

export interface FarmAnimal {
  id: string;
  name: string;
  emoji: string;
  home: FarmHomeId;
  /** Oyna'da kaç doğru cevap yapılınca kilidi açılır. */
  need: number;
  /** Boyut çarpanı. */
  size: number;
  /** Beslerken gösterilen yiyecek. */
  food: string;
  /** Yuvanın toplanma noktasına göre yatay kayma (%). */
  ox: number;
  oy: number;
  /** Mobil kayma. */
  mox: number;
  moy: number;
}

export const FARM_ANIMAL_COUNT = FARM_ANIMALS.length;

/** En son kazanılan hayvanın gerektirdiği kelime sayısı. */
export const FARM_LAST_NEED = Math.max(...FARM_ANIMALS.map((a) => a.need));

export const FARM_HOME_BY_ID: Record<FarmHomeId, FarmHome> = Object.fromEntries(
  FARM_HOMES.map((h) => [h.id, h]),
) as Record<FarmHomeId, FarmHome>;

/** Hayvanın yuvasına göre kısa açıklama (çocuğa söylenir). */
export function homeSentence(animal: FarmAnimal): string {
  return `${animal.name} ${FARM_HOME_BY_ID[animal.home].destination} gitti!`;
}
