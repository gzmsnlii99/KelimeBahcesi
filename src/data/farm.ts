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
    x: 25,
    y: 14,
    w: 13,
    mx: 41,
    my: 12,
    mw: 23,
    sx: 31.5,
    sy: 12,
    msx: 52.5,
    msy: 10,
    ax: 31.5,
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
    x: 41,
    y: 20,
    w: 10,
    mx: 2,
    my: 38,
    mw: 22,
    sx: 46,
    sy: 18,
    msx: 13,
    msy: 35.5,
    ax: 46,
    ay: 35.5,
    max: 13,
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
    x: 54,
    y: 12,
    w: 11,
    mx: 28,
    my: 34,
    mw: 20,
    sx: 59.5,
    sy: 10,
    msx: 38,
    msy: 32,
    ax: 59.5,
    ay: 30,
    max: 38,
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
    x: 87,
    y: 24,
    w: 6.5,
    mx: 80,
    my: 10,
    mw: 7,
    sx: 90.25,
    sy: 49.5,
    msx: 83.5,
    msy: 24,
    ax: 90.25,
    ay: 37,
    max: 83.5,
    may: 16,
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
    w: 21,
    mx: 1,
    my: 66,
    mw: 28,
    sx: 11.5,
    sy: 51.5,
    msx: 15,
    msy: 62.5,
    ax: 11.5,
    ay: 76,
    max: 15,
    may: 78,
    tone: '#8ecf6f',
  },
  {
    id: 'kulube',
    name: 'Köpek Kulübesi',
    sign: 'Kulübe',
    emoji: '🐕',
    destination: 'kulübesine',
    art: 'kennel',
    x: 68,
    y: 17,
    w: 9.5,
    mx: 52,
    my: 40,
    mw: 16,
    sx: 72.75,
    sy: 13.5,
    msx: 60,
    msy: 37.5,
    ax: 72.75,
    ay: 31.5,
    max: 60,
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
    x: 27,
    y: 68,
    w: 10,
    mx: 72,
    my: 42,
    mw: 15,
    sx: 32,
    sy: 65,
    msx: 79.5,
    msy: 39.5,
    ax: 32,
    ay: 84,
    max: 79.5,
    may: 54,
    tone: '#b98f6a',
  },
  {
    id: 'gol',
    name: 'Göl',
    sign: 'Göl',
    emoji: '💧',
    destination: 'göle',
    art: 'pond',
    x: 52,
    y: 45,
    w: 35,
    mx: 44,
    my: 65,
    mw: 38,
    sx: 69.5,
    sy: 41.5,
    msx: 63,
    msy: 62,
    ax: 69.5,
    ay: 74,
    max: 63,
    may: 79,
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
  { id: 'tavuk', name: 'Tavuk', emoji: '🐔', home: 'kumes', need: 1, size: 0.98, food: 'yem', ox: -4.5, oy: 0, mox: -2.5, moy: 0 },
  { id: 'inek', name: 'İnek', emoji: '🐄', home: 'ahir', need: 3, size: 1.22, food: 'ot', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'koyun', name: 'Koyun', emoji: '🐑', home: 'agil', need: 5, size: 1.08, food: 'cimen', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'at', name: 'At', emoji: '🐴', home: 'tavla', need: 7, size: 1.18, food: 'havuc', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'ordek', name: 'Ördek', emoji: '🦆', home: 'gol', need: 9, size: 0.9, food: 'ekmek', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'horoz', name: 'Horoz', emoji: '🐓', home: 'kumes', need: 11, size: 1.0, food: 'misir', ox: 2.5, oy: -1, mox: 2.5, moy: 0 },
  { id: 'keci', name: 'Keçi', emoji: '🐐', home: 'kecievi', need: 13, size: 1.04, food: 'yaprak', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'kopek', name: 'Köpek', emoji: '🐕', home: 'kulube', need: 15, size: 0.94, food: 'kemik', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'civciv', name: 'Civciv', emoji: '🐤', home: 'kumes', need: 17, size: 0.7, food: 'misirTanesi', ox: -1, oy: 4.5, mox: -2, moy: 4 },
  { id: 'balik', name: 'Balık', emoji: '🐟', home: 'gol', need: 19, size: 0.68, food: 'yosun', ox: 9.5, oy: -0.5, mox: 7.5, moy: 0 },
  { id: 'hindi', name: 'Hindi', emoji: '🦃', home: 'kumes', need: 21, size: 0.95, food: 'bugday', ox: 7.5, oy: 1.5, mox: 6.5, moy: 2 },
  { id: 'tavsan', name: 'Tavşan', emoji: '🐰', home: 'yuva', need: 23, size: 0.74, food: 'havuc', ox: 0, oy: 0, mox: 0, moy: 0 },
  { id: 'ari', name: 'Arı', emoji: '🐝', home: 'kovan', need: 25, size: 0.66, food: 'cicek', ox: 0, oy: 0, mox: -7, moy: 0 },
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
