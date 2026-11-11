/** Çiftlik: hayvanlar, yuvaları, yiyecekleri ve sahne yerleşimleri. */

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
  | 'cowfield'
  | 'horsebarn'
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
  /** Tabelada yazan kısa ad. Boşsa sahnede tabela çizilmez. */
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
  /** Hayvanların toplandığı nokta (yuvanın önü / içi). */
  ax: number;
  ay: number;
  max: number;
  may: number;
  tone: string;
}

export const FARM_HOMES: FarmHome[] = [
  {
    id: 'ahir',
    name: 'İnek Çayırı',
    sign: 'İnek Çayırı',
    emoji: '🐄',
    destination: 'çayırına',
    art: 'cowfield',
    x: 0.5,
    y: 5,
    w: 25,
    mx: 0.5,
    my: 5,
    mw: 40,
    sx: 13,
    sy: 8.5,
    msx: 20,
    msy: 6.5,
    ax: 12.5,
    ay: 35,
    max: 20,
    may: 23,
    tone: '#c98f4e',
  },
  {
    id: 'tavla',
    name: 'At Ahırı',
    sign: 'At Ahırı',
    emoji: '🐴',
    destination: 'ahırına',
    art: 'horsebarn',
    x: 28.5,
    y: 14,
    w: 15,
    mx: 42,
    my: 11,
    mw: 27,
    sx: 36,
    sy: 11.5,
    msx: 55.5,
    msy: 8.5,
    ax: 36,
    ay: 31,
    max: 55.5,
    may: 23,
    tone: '#b07a45',
  },
  {
    id: 'kumes',
    name: 'Kümes',
    sign: 'Kümes',
    emoji: '🐔',
    destination: 'kümesine',
    art: 'coop',
    x: 46,
    y: 7,
    w: 18,
    mx: 1,
    my: 31,
    mw: 34,
    sx: 55,
    sy: 9,
    msx: 18,
    msy: 29.5,
    ax: 55,
    ay: 29.5,
    max: 18,
    may: 48.5,
    tone: '#c98f4e',
  },
  {
    id: 'kecievi',
    name: 'Keçi Kulübesi',
    sign: 'Keçi Evi',
    emoji: '🐐',
    destination: 'kulübesine',
    art: 'goatshed',
    x: 67,
    y: 13,
    w: 14,
    mx: 66,
    my: 32,
    mw: 26,
    sx: 74,
    sy: 14,
    msx: 79,
    msy: 33.5,
    ax: 74,
    ay: 28.5,
    max: 79,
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
    x: 81.5,
    y: 1,
    w: 15.5,
    mx: 70.5,
    my: 2,
    mw: 21,
    sx: 88,
    sy: 49,
    msx: 77,
    msy: 26.5,
    ax: 88.5,
    ay: 32.5,
    max: 80,
    may: 17.5,
    tone: '#e8a72f',
  },
  {
    id: 'agil',
    name: 'Koyun Ağılı',
    sign: 'Ağıl',
    emoji: '🐑',
    destination: 'ağılına',
    art: 'pen',
    x: 0.5,
    y: 54,
    w: 25,
    mx: 0.5,
    my: 57,
    mw: 32,
    sx: 13,
    sy: 62,
    msx: 13,
    msy: 60.5,
    ax: 13,
    ay: 76,
    max: 13,
    may: 67.5,
    tone: '#8ecf6f',
  },
  {
    id: 'kulube',
    name: 'Köpek Kulübesi',
    sign: 'Kulübe',
    emoji: '🐕',
    destination: 'kulübesine',
    art: 'kennel',
    x: 83,
    y: 61,
    w: 11.5,
    mx: 75,
    my: 80.5,
    mw: 15,
    sx: 88.75,
    sy: 60,
    msx: 82.5,
    msy: 77.5,
    ax: 88.75,
    ay: 72,
    max: 82.5,
    may: 85,
    tone: '#d98a5b',
  },
  {
    id: 'yuva',
    name: 'Tavşan Yuvası',
    sign: 'Tavşan Yuvası',
    emoji: '🐰',
    destination: 'yuvasına',
    art: 'burrow',
    x: 32,
    y: 69,
    w: 12,
    mx: 35,
    my: 64,
    mw: 15,
    sx: 38,
    sy: 65,
    msx: 42.5,
    msy: 62.5,
    ax: 38,
    ay: 82.5,
    max: 42.5,
    may: 73.5,
    tone: '#b98f6a',
  },
  {
    id: 'gol',
    name: 'Göl',
    sign: 'Göl',
    emoji: '💧',
    destination: 'göle',
    art: 'pond',
    x: 47,
    y: 57,
    w: 26,
    mx: 39,
    my: 79,
    mw: 31,
    sx: 60,
    sy: 54,
    msx: 57.5,
    msy: 75.5,
    ax: 60,
    ay: 75.5,
    max: 55.5,
    may: 86.5,
    tone: '#5aa9d6',
  },
];

/** Yiyecek çizimleri. Her hayvanın kendi yiyeceği var. */
export type FarmFoodId =
  | 'yem'
  | 'ot'
  | 'cimen'
  | 'havuc'
  | 'ekmek'
  | 'misir'
  | 'yaprak'
  | 'kemik'
  | 'misirTanesi'
  | 'yosun'
  | 'bugday'
  | 'cicek';

export interface FarmFood {
  id: FarmFoodId;
  name: string;
}

export const FARM_FOODS: FarmFood[] = [
  { id: 'yem', name: 'Yem' },
  { id: 'ot', name: 'Ot' },
  { id: 'cimen', name: 'Çimen' },
  { id: 'havuc', name: 'Havuç' },
  { id: 'ekmek', name: 'Ekmek' },
  { id: 'misir', name: 'Mısır' },
  { id: 'yaprak', name: 'Yaprak' },
  { id: 'kemik', name: 'Kemik' },
  { id: 'misirTanesi', name: 'Mısır tanesi' },
  { id: 'yosun', name: 'Yosun' },
  { id: 'bugday', name: 'Buğday' },
  { id: 'cicek', name: 'Çiçek' },
];

export const FARM_FOOD_BY_ID: Record<FarmFoodId, FarmFood> = Object.fromEntries(
  FARM_FOODS.map((f) => [f.id, f]),
) as Record<FarmFoodId, FarmFood>;

/**
 * Çocukların tanıdığı çiftlik hayvanları.
 * Sıra = kazanma sırası; `need` Oyna'da yapılan doğru cevap sayısıdır.
 * `ox/oy`: yuvanın toplanma noktasına göre kayma (yüzde).
 */
export const FARM_ANIMALS: FarmAnimal[] = [
  { id: 'tavuk', name: 'Tavuk', emoji: '🐔', home: 'kumes', need: 1, size: 0.96, food: 'yem', ox: -8.5, oy: 0, mox: -8, moy: 0 },
  { id: 'inek', name: 'İnek', emoji: '🐄', home: 'ahir', need: 3, size: 1.2, food: 'ot', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'koyun', name: 'Koyun', emoji: '🐑', home: 'agil', need: 5, size: 1.08, food: 'cimen', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'at', name: 'At', emoji: '🐴', home: 'tavla', need: 7, size: 1.14, food: 'havuc', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'ordek', name: 'Ördek', emoji: '🦆', home: 'gol', need: 9, size: 1.0, food: 'ekmek', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'horoz', name: 'Horoz', emoji: '🐓', home: 'kumes', need: 11, size: 0.98, food: 'misir', ox: -1, oy: -1, mox: -1, moy: -1 },
  { id: 'keci', name: 'Keçi', emoji: '🐐', home: 'kecievi', need: 13, size: 1.06, food: 'yaprak', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'kopek', name: 'Köpek', emoji: '🐕', home: 'kulube', need: 15, size: 1.0, food: 'kemik', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'civciv', name: 'Civciv', emoji: '🐤', home: 'kumes', need: 17, size: 0.84, food: 'misirTanesi', ox: -4.5, oy: 1.5, mox: 4, moy: 1 },
  { id: 'balik', name: 'Balık', emoji: '🐟', home: 'gol', need: 19, size: 0.84, food: 'yosun', ox: 8, oy: -0.5, mox: 7.5, moy: 0 },
  { id: 'hindi', name: 'Hindi', emoji: '🦃', home: 'kumes', need: 21, size: 0.94, food: 'bugday', ox: 6, oy: 1, mox: 7, moy: 2 },
  { id: 'tavsan', name: 'Tavşan', emoji: '🐰', home: 'yuva', need: 23, size: 0.88, food: 'havuc', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'ari', name: 'Arı', emoji: '🐝', home: 'kovan', need: 25, size: 0.52, food: 'cicek', ox: -4, oy: 0, mox: -4, moy: 0 },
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
  /** Beslerken verilecek yiyecek. */
  food: FarmFoodId;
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
