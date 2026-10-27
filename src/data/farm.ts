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
    y: 16,
    w: 28.5,
    mx: 0.5,
    my: 17,
    mw: 30,
    sx: 15,
    sy: 20.5,
    msx: 15,
    msy: 16.8,
    ax: 14.5,
    ay: 38.5,
    max: 14.5,
    may: 30,
    tone: '#c98f4e',
  },
  {
    id: 'tavla',
    name: 'At Ahırı',
    sign: 'At Ahırı',
    emoji: '🐴',
    destination: 'ahırına',
    art: 'horsebarn',
    x: 30,
    y: 24,
    w: 16.5,
    mx: 32,
    my: 22.5,
    mw: 18.5,
    sx: 38,
    sy: 23.2,
    msx: 41.5,
    msy: 20,
    ax: 38,
    ay: 41.4,
    max: 38.5,
    may: 31,
    tone: '#b07a45',
  },
  {
    id: 'kumes',
    name: 'Kümes',
    sign: 'Kümes',
    emoji: '🐔',
    destination: 'kümesine',
    art: 'coop',
    x: 47.5,
    y: 27.5,
    w: 13,
    mx: 52.5,
    my: 20.5,
    mw: 16,
    sx: 54,
    sy: 25.4,
    msx: 61.5,
    msy: 19.2,
    ax: 51,
    ay: 42,
    max: 54,
    may: 31.5,
    tone: '#c98f4e',
  },
  {
    id: 'kecievi',
    name: 'Keçi Kulübesi',
    sign: 'Keçi Evi',
    emoji: '🐐',
    destination: 'kulübesine',
    art: 'goatshed',
    x: 62.5,
    y: 21,
    w: 14,
    mx: 70,
    my: 21.5,
    mw: 15.5,
    sx: 69.5,
    sy: 21.2,
    msx: 77,
    msy: 22,
    ax: 69,
    ay: 35.3,
    max: 71,
    may: 32,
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
    y: 15,
    w: 6.8,
    mx: 87.5,
    my: 39,
    mw: 7,
    sx: 85,
    sy: 36.5,
    msx: 85,
    msy: 52.5,
    ax: 91.5,
    ay: 26.5,
    max: 91.5,
    may: 44.5,
    tone: '#e8a72f',
  },
  {
    id: 'agil',
    name: 'Koyun Ağılı',
    sign: 'Ağıl',
    emoji: '🐑',
    destination: 'ağılına',
    art: 'pen',
    x: 3,
    y: 59.5,
    w: 23.5,
    mx: 2,
    my: 51,
    mw: 28,
    sx: 14.5,
    sy: 56.8,
    msx: 16.5,
    msy: 47.3,
    ax: 16.5,
    ay: 71.5,
    max: 16,
    may: 58,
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
    y: 61.5,
    w: 10.5,
    mx: 33,
    my: 62,
    mw: 13.5,
    sx: 38,
    sy: 58.5,
    msx: 39.5,
    msy: 56.5,
    ax: 38.5,
    ay: 71.5,
    max: 39,
    may: 67.5,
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
    y: 69.5,
    w: 11,
    mx: 50,
    my: 55,
    mw: 12,
    sx: 59,
    sy: 66.2,
    msx: 55,
    msy: 49.2,
    ax: 60.5,
    ay: 78,
    max: 59,
    may: 58.5,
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
    my: 71,
    mw: 32,
    sx: 90,
    sy: 57,
    msx: 72,
    msy: 68.8,
    ax: 73.5,
    ay: 71.5,
    max: 68.5,
    may: 78.5,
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
  { id: 'horoz', name: 'Horoz', emoji: '🐓', home: 'kumes', need: 11, size: 1.0, food: 'misir', ox: 2.5, oy: -1, mox: 2.5, moy: -1 },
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
