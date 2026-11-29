import type { CategoryId, FoodSubcategoryId } from './categories';

export type WordLevel = 1 | 2 | 3;

export interface Word {
  id: string;
  text: string;
  emoji: string;
  category: CategoryId;
  subCategory?: FoodSubcategoryId;
  level: WordLevel;
  /** Varsayılan kelimeler gizlenebilir, silinmez. */
  isCustom?: boolean;
  hidden?: boolean;
  /** Vahşi hayvan: Oyna'da yalnızca çiftlik tamamlanınca sorulur. */
  wild?: boolean;
}

/** Türkçe karakterleri ASCII id için sadeleştirir. */
export function toWordId(text: string): string {
  return text
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

type RawWord = [
  text: string,
  emoji: string,
  category: CategoryId,
  level: WordLevel,
  wild?: boolean,
  subCategory?: FoodSubcategoryId,
];

const RAW: RawWord[] = [
  // hayvanlar
  ['kedi', '🐱', 'hayvanlar', 1],
  ['köpek', '🐶', 'hayvanlar', 1],
  ['kuş', '🐦', 'hayvanlar', 1],
  ['balık', '🐟', 'hayvanlar', 1],
  ['inek', '🐮', 'hayvanlar', 1],
  ['at', '🐴', 'hayvanlar', 1],
  ['tavşan', '🐰', 'hayvanlar', 2],
  ['kurbağa', '🐸', 'hayvanlar', 2],
  ['arı', '🐝', 'hayvanlar', 2],
  ['kaplumbağa', '🐢', 'hayvanlar', 3],
  // bahçemdeki çiftlik hayvanları — Oyna'da hayvan sorularına eklenir
  ['tavuk', '🐔', 'hayvanlar', 1],
  ['koyun', '🐑', 'hayvanlar', 1],
  ['ördek', '🦆', 'hayvanlar', 1],
  ['horoz', '🐓', 'hayvanlar', 1],
  ['keçi', '🐐', 'hayvanlar', 2],
  ['civciv', '🐤', 'hayvanlar', 1],
  ['hindi', '🦃', 'hayvanlar', 2],
  // vahşi hayvanlar — normal hayvanlar öğrenilince basitten zora doğru aralara eklenir
  ['aslan', '🦁', 'hayvanlar', 2, true],
  ['fil', '🐘', 'hayvanlar', 2, true],
  ['zürafa', '🦒', 'hayvanlar', 2, true],
  ['maymun', '🐒', 'hayvanlar', 2, true],
  ['panda', '🐼', 'hayvanlar', 2, true],
  ['yunus', '🐬', 'hayvanlar', 2, true],
  ['kaplan', '🐯', 'hayvanlar', 3, true],
  ['zebra', '🦓', 'hayvanlar', 3, true],
  ['deve', '🐫', 'hayvanlar', 3, true],
  ['penguen', '🐧', 'hayvanlar', 3, true],
  ['timsah', '🐊', 'hayvanlar', 3, true],
  ['kanguru', '🦘', 'hayvanlar', 3, true],
  ['koala', '🐨', 'hayvanlar', 3, true],
  ['su aygırı', '🦛', 'hayvanlar', 3, true],
  ['kutup ayısı', '🐻‍❄️', 'hayvanlar', 3, true],
  ['gergedan', '🦏', 'hayvanlar', 3, true],
  // yiyecekler — meyveler ve sebzeler (kolay → orta → zor)
  // Seviye 1 (15 temel meyve ve sebze)
  ['elma', '🍎', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['muz', '🍌', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['çilek', '🍓', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['portakal', '🍊', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['armut', '🍐', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['karpuz', '🍉', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['üzüm', '🍇', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['kiraz', '🍒', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['havuç', '🥕', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['domates', '🍅', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['salatalık', '🥒', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['patates', '🥔', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['biber', '🫑', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['mısır', '🌽', 'yiyecekler', 1, false, 'meyve-sebze'],
  ['soğan', '🧅', 'yiyecekler', 1, false, 'meyve-sebze'],
  // Seviye 2 (17 orta meyve ve sebze)
  ['kavun', '🍈', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['şeftali', '🍑', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['mandalina', '🍊', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['erik', '🟣', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['limon', '🍋', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['kayısı', '🟠', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['ananas', '🍍', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['kivi', '🥝', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['bezelye', '🫛', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['marul', '🥬', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['sarımsak', '🧄', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['brokoli', '🥦', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['ıspanak', '🥬', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['kabak', '🥒', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['patlıcan', '🍆', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['lahana', '🥬', 'yiyecekler', 2, false, 'meyve-sebze'],
  ['mantar', '🍄', 'yiyecekler', 2, false, 'meyve-sebze'],
  // Seviye 3 (16 ileri meyve ve sebze)
  ['incir', '🟣', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['nar', '🔴', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['ayva', '🟡', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['vişne', '🍒', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['dut', '🟣', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['böğürtlen', '🫐', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['karnabahar', '🥦', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['taze fasulye', '🫛', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['pırasa', '🌱', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['turp', '🔴', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['pancar', '🟣', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['kereviz', '🥬', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['enginar', '🌿', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['balkabağı', '🎃', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['bamya', '🫛', 'yiyecekler', 3, false, 'meyve-sebze'],
  ['maydanoz', '🌿', 'yiyecekler', 3, false, 'meyve-sebze'],
  // yemekler ve içecekler (kullanıcı listesiyle netleştirilecek)
  ['ekmek', '🍞', 'yiyecekler', 1, false, 'yemekler'],
  ['süt', '🥛', 'yiyecekler', 1, false, 'icecekler'],
  ['yumurta', '🥚', 'yiyecekler', 1, false, 'yemekler'],
  ['peynir', '🧀', 'yiyecekler', 2, false, 'yemekler'],
  // tasitlar
  ['araba', '🚗', 'tasitlar', 1],
  ['otobüs', '🚌', 'tasitlar', 1],
  ['uçak', '✈️', 'tasitlar', 1],
  ['gemi', '🚢', 'tasitlar', 1],
  ['bisiklet', '🚲', 'tasitlar', 2],
  ['tren', '🚆', 'tasitlar', 2],
  ['kamyon', '🚚', 'tasitlar', 2],
  ['helikopter', '🚁', 'tasitlar', 3],
  ['motosiklet', '🏍️', 'tasitlar', 3],
  ['ambulans', '🚑', 'tasitlar', 3],
  // giysiler
  ['ayakkabı', '👟', 'giysiler', 1],
  ['çorap', '🧦', 'giysiler', 1],
  ['şapka', '🧢', 'giysiler', 1],
  ['tişört', '👕', 'giysiler', 2],
  ['pantolon', '👖', 'giysiler', 2],
  ['elbise', '👗', 'giysiler', 2],
  ['eldiven', '🧤', 'giysiler', 2],
  ['ceket', '🧥', 'giysiler', 3],
  ['atkı', '🧣', 'giysiler', 3],
  ['terlik', '🩴', 'giysiler', 3],
  // ev
  ['yatak', '🛏️', 'ev', 1],
  ['kapı', '🚪', 'ev', 1],
  ['sandalye', '🪑', 'ev', 1],
  ['kaşık', '🥄', 'ev', 1],
  ['lamba', '💡', 'ev', 2],
  ['saat', '⏰', 'ev', 2],
  ['telefon', '📱', 'ev', 2],
  ['anahtar', '🔑', 'ev', 2],
  ['fincan', '☕', 'ev', 3],
  ['diş fırçası', '🪥', 'ev', 3],
  // doga
  ['güneş', '☀️', 'doga', 1],
  ['ay', '🌙', 'doga', 1],
  ['yıldız', '⭐', 'doga', 1],
  ['bulut', '☁️', 'doga', 1],
  ['yağmur', '🌧️', 'doga', 2],
  ['çiçek', '🌸', 'doga', 2],
  ['ağaç', '🌳', 'doga', 2],
  ['kar', '❄️', 'doga', 2],
  ['gökkuşağı', '🌈', 'doga', 3],
  ['yaprak', '🍃', 'doga', 3],
];

export const DEFAULT_WORDS: Word[] = RAW.map(
  ([text, emoji, category, level, wild, subCategory]) => ({
    id: toWordId(text),
    text,
    emoji,
    category,
    ...(subCategory ? { subCategory } : {}),
    level,
    isCustom: false,
    hidden: false,
    ...(wild ? { wild: true } : {}),
  }),
);

/** Vahşi hayvan kelimeleri (çiftlik tamamlanınca Oyna'da açılır). */
export const WILD_WORDS: Word[] = DEFAULT_WORDS.filter((w) => w.wild);

const DEFAULT_SUBCATEGORY_BY_ID = new Map<string, FoodSubcategoryId>(
  DEFAULT_WORDS.filter((w) => w.subCategory).map((w) => [w.id, w.subCategory!]),
);

/** Kayıtlı kelimede henüz yoksa varsayılan kelimeden alt kategoriyi çözer. */
export function getWordSubCategory(word: Word): FoodSubcategoryId | undefined {
  return word.subCategory ?? DEFAULT_SUBCATEGORY_BY_ID.get(word.id);
}

const FRUIT_WORD_IDS = new Set([
  'elma',
  'muz',
  'cilek',
  'portakal',
  'armut',
  'karpuz',
  'uzum',
  'kiraz',
  'kavun',
  'seftali',
  'mandalina',
  'erik',
  'limon',
  'kayisi',
  'ananas',
  'kivi',
  'incir',
  'nar',
  'ayva',
  'visne',
  'dut',
  'bogurtlen',
]);

/** Meyveler ve Sebzeler alt kategorisindeki bir kelimenin meyve mi sebze mi olduğunu döndürür. */
export function getProduceGroup(word: Word): 'fruit' | 'vegetable' | undefined {
  if (getWordSubCategory(word) !== 'meyve-sebze') return undefined;
  return FRUIT_WORD_IDS.has(word.id) ? 'fruit' : 'vegetable';
}

export const DEFAULT_WORD_COUNT = DEFAULT_WORDS.length;
