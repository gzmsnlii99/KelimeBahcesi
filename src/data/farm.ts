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
    y: 8,
    w: 21,
    mx: 1,
    my: 6,
    mw: 36,
    sx: 11,
    sy: 10,
    msx: 19,
    msy: 8,
    ax: 11,
    ay: 35,
    max: 19,
    may: 24,
    tone: '#c98f4e',
  },
  {
    id: 'tavla',
    name: 'At Ahırı',
    sign: 'At Ahırı',
    emoji: '🐴',
    destination: 'ahırına',
    art: 'horsebarn',
    x: 26,
    y: 14,
    w: 13,
    mx: 41,
    my: 12,
    mw: 23,
    sx: 32.5,
    sy: 12,
    msx: 52.5,
    msy: 10,
    ax: 32.5,
    ay: 31,
    max: 52.5,
    may: 26,
    tone: '#b07a45',
  },
  {
    id: 'kumes',
    name: 'Kümes',
    sign: 'Kümes',
    emoji: '🐔',
    destination: 'kümesine',
    art: 'coop',
    x: 43.5,
    y: 20,
    w: 10,
    mx: 2,
    my: 36,
    mw: 23,
    sx: 48.5,
    sy: 18,
    msx: 13.5,
    msy: 33.5,
    ax: 48.5,
    ay: 35.5,
    max: 13.5,
    may: 52,
    tone: '#c98f4e',
  },
  {
    id: 'kecievi',
    name: 'Keçi Kulübesi',
    sign: 'Keçi Evi',
    emoji: '🐐',
    destination: 'kulübesine',
    art: 'goatshed',
    x: 58,
    y: 12,
    w: 11,
    mx: 30,
    my: 32,
    mw: 21,
    sx: 63.5,
    sy: 10,
    msx: 40.5,
    msy: 30.5,
    ax: 63.5,
    ay: 30,
    max: 40.5,
    may: 46,
    tone: '#9c7b4e',
  },
  {
    id: 'kovan',
    name: 'Arı Kovanı',
    sign: 'Kovan',
    emoji: '🍯',
    destination: 'kovanına',
    art: 'hive',
    x: 87.5,
    y: 5,
    w: 11,
    mx: 76,
    my: 3,
    mw: 14,
    sx: 93,
    sy: 38.5,
    msx: 83,
    msy: 20,
    ax: 93,
    ay: 25,
    max: 80,
    may: 12,
    tone: '#e8a72f',
  },
  {
    id: 'agil',
    name: 'Koyun Ağılı',
    sign: 'Ağıl',
    emoji: '🐑',
    destination: 'ağılına',
    art: 'pen',
    x: 1,
    y: 55,
    w: 22,
    mx: 1,
    my: 68,
    mw: 26,
    sx: 12,
    sy: 51.5,
    msx: 14,
    msy: 64.5,
    ax: 12,
    ay: 76,
    max: 14,
    may: 79,
    tone: '#8ecf6f',
  },
  {
    id: 'kulube',
    name: 'Köpek Kulübesi',
    sign: 'Kulübe',
    emoji: '🐕',
    destination: 'kulübesine',
    art: 'kennel',
    x: 73.5,
    y: 17,
    w: 9.5,
    mx: 57,
    my: 38,
    mw: 17,
    sx: 78.25,
    sy: 13.5,
    msx: 65.5,
    msy: 35.5,
    ax: 78.25,
    ay: 31.5,
    max: 65.5,
    may: 49,
    tone: '#d98a5b',
  },
  {
    id: 'yuva',
    name: 'Tavşan Yuvası',
    sign: 'Tavşan Yuvası',
    emoji: '🐰',
    destination: 'yuvasına',
    art: 'burrow',
    x: 34,
    y: 68,
    w: 10,
    mx: 33,
    my: 72,
    mw: 12,
    sx: 39,
    sy: 65,
    msx: 39,
    msy: 69.5,
    ax: 39,
    ay: 84,
    max: 39,
    may: 81,
    tone: '#b98f6a',
  },
  {
    id: 'gol',
    name: 'Göl',
    sign: 'Göl',
    emoji: '💧',
    destination: 'göle',
    art: 'pond',
    x: 55,
    y: 45,
    w: 37,
    mx: 51,
    my: 64,
    mw: 37,
    sx: 73.5,
    sy: 41.5,
    msx: 69.5,
    msy: 61,
    ax: 73.5,
    ay: 74,
    max: 69.5,
    may: 76,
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
  { id: 'tavuk', name: 'Tavuk', emoji: '🐔', home: 'kumes', need: 1, size: 0.96, food: 'yem', ox: -7, oy: 1, mox: -3, moy: 0 },
  { id: 'inek', name: 'İnek', emoji: '🐄', home: 'ahir', need: 3, size: 1.2, food: 'ot', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'koyun', name: 'Koyun', emoji: '🐑', home: 'agil', need: 5, size: 1.08, food: 'cimen', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'at', name: 'At', emoji: '🐴', home: 'tavla', need: 7, size: 1.14, food: 'havuc', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'ordek', name: 'Ördek', emoji: '🦆', home: 'gol', need: 9, size: 1.0, food: 'ekmek', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'horoz', name: 'Horoz', emoji: '🐓', home: 'kumes', need: 11, size: 0.98, food: 'misir', ox: 0.5, oy: -2, mox: 1.5, moy: -2 },
  { id: 'keci', name: 'Keçi', emoji: '🐐', home: 'kecievi', need: 13, size: 1.06, food: 'yaprak', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'kopek', name: 'Köpek', emoji: '🐕', home: 'kulube', need: 15, size: 1.0, food: 'kemik', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'civciv', name: 'Civciv', emoji: '🐤', home: 'kumes', need: 17, size: 0.84, food: 'misirTanesi', ox: -4, oy: 8, mox: -2, moy: 4 },
  { id: 'balik', name: 'Balık', emoji: '🐟', home: 'gol', need: 19, size: 0.84, food: 'yosun', ox: 9.5, oy: -0.5, mox: 7.5, moy: 0 },
  { id: 'hindi', name: 'Hindi', emoji: '🦃', home: 'kumes', need: 21, size: 0.94, food: 'bugday', ox: 6.5, oy: 3.5, mox: 6, moy: 3.5 },
  { id: 'tavsan', name: 'Tavşan', emoji: '🐰', home: 'yuva', need: 23, size: 0.88, food: 'havuc', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'ari', name: 'Arı', emoji: '🐝', home: 'kovan', need: 25, size: 0.62, food: 'cicek', ox: -3, oy: 0, mox: -3, moy: 0 },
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
