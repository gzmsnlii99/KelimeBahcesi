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
  /** Tabelanın, yuvanın çizim tepesine göre dikey konumu (0–1). */
  signTop: number;
  /** Tabelanın yatay konumu (yüzde, varsayılan 50). */
  signX?: number;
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
    signTop: 0.2,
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
    x: 26.5,
    y: 14,
    w: 14.5,
    mx: 42,
    my: 11,
    mw: 27,
    signTop: 0.03,
    ax: 33.75,
    ay: 36.5,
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
    x: 41.5,
    y: 4,
    w: 27.5,
    mx: 1,
    my: 29,
    mw: 49,
    signTop: 0.11,
    signX: 31.6,
    ax: 55.25,
    ay: 32.5,
    max: 25.5,
    may: 48,
    tone: '#c98f4e',
  },
  {
    id: 'kecievi',
    name: 'Keçi Kulübesi',
    sign: 'Keçi Evi',
    emoji: '🐐',
    destination: 'kulübesine',
    art: 'goatshed',
    x: 71.5,
    y: 27,
    w: 12.8,
    mx: 67,
    my: 42,
    mw: 25,
    signTop: 0.27,
    ax: 77.9,
    ay: 44.5,
    max: 79.5,
    may: 53.5,
    tone: '#9c7b4e',
  },
  {
    id: 'kovan',
    name: 'Arı Kovanı',
    sign: 'Kovan',
    emoji: '🍯',
    destination: 'kovanına',
    art: 'hive',
    x: 85.5,
    y: 2.5,
    w: 11.8,
    mx: 74,
    my: 3,
    mw: 17,
    signTop: 0.12,
    ax: 90.8,
    ay: 26,
    max: 81.5,
    may: 15.5,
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
    signTop: 0.31,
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
    y: 57,
    w: 11.5,
    mx: 75,
    my: 76,
    mw: 15,
    signTop: 0.15,
    ax: 88.75,
    ay: 85.5,
    max: 82.5,
    may: 91,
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
    signTop: 0.35,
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
    x: 44.5,
    y: 55.5,
    w: 31,
    mx: 35,
    my: 76,
    mw: 38,
    signTop: 0.18,
    ax: 60,
    ay: 76,
    max: 54,
    may: 86,
    tone: '#5aa9d6',
  },
];

/** Yiyecek çizimleri. */
export type FarmFoodId =
  | 'yem'
  | 'ot'
  | 'cimen'
  | 'havuc'
  | 'yosun'
  | 'misir'
  | 'yaprak'
  | 'kemik'
  | 'cicek';

export interface FarmFood {
  id: FarmFoodId;
  name: string;
  /** Panelde hangi hayvan(lar)ın yediğini gösteren kısa etiket. */
  label: string;
}

export const FARM_FOODS: FarmFood[] = [
  { id: 'yem', name: 'Yem', label: 'Kümes hayvanları, Ördek' },
  { id: 'ot', name: 'Ot', label: 'İnek, Koyun, Keçi, At' },
  { id: 'cimen', name: 'Çimen', label: 'Koyun, İnek, Keçi, At, Tavşan' },
  { id: 'havuc', name: 'Havuç', label: 'At, Tavşan' },
  { id: 'yosun', name: 'Su yosunu', label: 'Ördek, Balık' },
  { id: 'misir', name: 'Mısır', label: 'Kümes hayvanları, At, Ördek' },
  { id: 'yaprak', name: 'Yaprak', label: 'Keçi, İnek, Koyun, Tavşan' },
  { id: 'kemik', name: 'Kemik', label: 'Köpek' },
  { id: 'cicek', name: 'Çiçek', label: 'Arı' },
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
  { id: 'tavuk', name: 'Tavuk', emoji: '🐔', home: 'kumes', need: 1, size: 0.96, food: 'yem', extraFoods: ['misir'], ox: -10.5, oy: 1.5, mox: -14, moy: 1, rx: 1.5, ry: 1.4 },
  { id: 'inek', name: 'İnek', emoji: '🐄', home: 'ahir', need: 3, size: 1.2, food: 'ot', extraFoods: ['cimen', 'yaprak'], ox: 0, oy: 0, mox: 0, moy: 0, rx: 3.2, ry: 2.0 },
  { id: 'koyun', name: 'Koyun', emoji: '🐑', home: 'agil', need: 5, size: 1.08, food: 'cimen', extraFoods: ['ot', 'yaprak'], ox: 0, oy: 0, mox: 0, moy: 0, rx: 3.0, ry: 1.8 },
  { id: 'at', name: 'At', emoji: '🐴', home: 'tavla', need: 7, size: 1.14, food: 'havuc', extraFoods: ['misir', 'ot', 'cimen'], ox: 0, oy: 0, mox: 0, moy: 0, rx: 2.2, ry: 1.6 },
  { id: 'ordek', name: 'Ördek', emoji: '🦆', home: 'gol', need: 9, size: 0.92, food: 'yosun', extraFoods: ['yem', 'misir'], ox: -6.0, oy: -0.5, mox: -7.5, moy: -0.5, rx: 1.8, ry: 2.4 },
  { id: 'horoz', name: 'Horoz', emoji: '🐓', home: 'kumes', need: 11, size: 0.98, food: 'misir', extraFoods: ['yem'], ox: -4.5, oy: -2, mox: -6, moy: -2.5, rx: 1.6, ry: 1.2 },
  { id: 'keci', name: 'Keçi', emoji: '🐐', home: 'kecievi', need: 13, size: 1.04, food: 'yaprak', extraFoods: ['ot', 'cimen'], ox: 0, oy: 0, mox: 0, moy: 0, rx: 2.0, ry: 1.5 },
  { id: 'kopek', name: 'Köpek', emoji: '🐕', home: 'kulube', need: 15, size: 1.0, food: 'kemik', ox: 0, oy: 0, mox: 0, moy: 0, rx: 3.2, ry: 1.4 },
  { id: 'civciv', name: 'Civciv', emoji: '🐤', home: 'kumes', need: 17, size: 0.84, food: 'misir', extraFoods: ['yem'], ox: 0.2, oy: 2, mox: 1, moy: 2, rx: 1.1, ry: 1.4 },
  { id: 'balik', name: 'Balık', emoji: '🐟', home: 'gol', need: 19, size: 0.78, food: 'yosun', ox: 6.0, oy: 0.5, mox: 7.5, moy: 0.5, rx: 1.8, ry: 2.2 },
  { id: 'hindi', name: 'Hindi', emoji: '🦃', home: 'kumes', need: 21, size: 0.94, food: 'misir', extraFoods: ['yem'], ox: 9.2, oy: 2, mox: 15.5, moy: 1.5, rx: 1.6, ry: 1.4 },
  { id: 'tavsan', name: 'Tavşan', emoji: '🐰', home: 'yuva', need: 23, size: 0.88, food: 'havuc', extraFoods: ['cimen', 'yaprak'], ox: 0, oy: 0, mox: 0, moy: 0, rx: 2.2, ry: 1.4 },
  { id: 'ari', name: 'Arı', emoji: '🐝', home: 'kovan', need: 25, size: 0.48, food: 'cicek', ox: -3.2, oy: -0.5, mox: -3.5, moy: 0, rx: 2.2, ry: 2.4 },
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
  /** Beslerken öncelikli yiyecek. */
  food: FarmFoodId;
  /** Hayvanın kabul ettiği ek yiyecekler. */
  extraFoods?: FarmFoodId[];
  /** Yuvanın toplanma noktasına göre yatay kayma (%). */
  ox: number;
  oy: number;
  /** Mobil kayma. */
  mox: number;
  moy: number;
  /** Yuva içinde doğal gezinme sınırı (sahne yüzdesi ±rx, ±ry). */
  rx: number;
  ry: number;
}

export const FARM_ANIMAL_COUNT = FARM_ANIMALS.length;

/** En son kazanılan hayvanın gerektirdiği kelime sayısı. */
export const FARM_LAST_NEED = Math.max(...FARM_ANIMALS.map((a) => a.need));

export const FARM_HOME_BY_ID: Record<FarmHomeId, FarmHome> = Object.fromEntries(
  FARM_HOMES.map((h) => [h.id, h]),
) as Record<FarmHomeId, FarmHome>;

/** Hayvan verilen yiyeceği yiyebiliyor mu? */
export function animalAcceptsFood(animal: FarmAnimal, foodId: FarmFoodId): boolean {
  return animal.food === foodId || (animal.extraFoods?.includes(foodId) ?? false);
}

/** Hayvanın yuvasına göre kısa açıklama (çocuğa söylenir). */
export function homeSentence(animal: FarmAnimal): string {
  return `${animal.name} ${FARM_HOME_BY_ID[animal.home].destination} gitti!`;
}
