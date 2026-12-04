import type { CategoryId, FoodSubcategoryId } from './categories';

export type WordLevel = 1 | 2 | 3;

export interface Word {
  id: string;
  text: string;
  emoji: string;
  category: CategoryId;
  subCategory?: FoodSubcategoryId;
  level: WordLevel;
  /** Söyle etkinliğinde kelimeye ek olarak kabul edilen alternatif cevaplar. */
  acceptedAnswers?: string[];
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
  idOverride?: string,
  acceptedAnswers?: string[],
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
  // yiyecekler — meyveler (22 meyve: kolay → orta → zor)
  // Seviye 1 (8 temel meyve)
  ['elma', '🍎', 'yiyecekler', 1, false, 'meyveler'],
  ['muz', '🍌', 'yiyecekler', 1, false, 'meyveler'],
  ['çilek', '🍓', 'yiyecekler', 1, false, 'meyveler'],
  ['portakal', '🍊', 'yiyecekler', 1, false, 'meyveler'],
  ['armut', '🍐', 'yiyecekler', 1, false, 'meyveler'],
  ['karpuz', '🍉', 'yiyecekler', 1, false, 'meyveler'],
  ['üzüm', '🍇', 'yiyecekler', 1, false, 'meyveler'],
  ['kiraz', '🍒', 'yiyecekler', 1, false, 'meyveler'],
  // Seviye 2 (8 orta meyve)
  ['kavun', '🍈', 'yiyecekler', 2, false, 'meyveler'],
  ['şeftali', '🍑', 'yiyecekler', 2, false, 'meyveler'],
  ['mandalina', '🍊', 'yiyecekler', 2, false, 'meyveler'],
  ['erik', '🍏', 'yiyecekler', 2, false, 'meyveler'],
  ['limon', '🍋', 'yiyecekler', 2, false, 'meyveler'],
  ['kayısı', '🟠', 'yiyecekler', 2, false, 'meyveler'],
  ['ananas', '🍍', 'yiyecekler', 2, false, 'meyveler'],
  ['kivi', '🥝', 'yiyecekler', 2, false, 'meyveler'],
  // Seviye 3 (6 ileri meyve)
  ['incir', '🟣', 'yiyecekler', 3, false, 'meyveler'],
  ['nar', '🔴', 'yiyecekler', 3, false, 'meyveler'],
  ['ayva', '🟡', 'yiyecekler', 3, false, 'meyveler'],
  ['vişne', '🍒', 'yiyecekler', 3, false, 'meyveler'],
  ['dut', '🩷', 'yiyecekler', 3, false, 'meyveler'],
  ['böğürtlen', '🫐', 'yiyecekler', 3, false, 'meyveler'],
  // yiyecekler — sebzeler (26 sebze: kolay → orta → zor)
  // Seviye 1 (7 temel sebze)
  ['havuç', '🥕', 'yiyecekler', 1, false, 'sebzeler'],
  ['domates', '🍅', 'yiyecekler', 1, false, 'sebzeler'],
  ['salatalık', '🥒', 'yiyecekler', 1, false, 'sebzeler'],
  ['patates', '🥔', 'yiyecekler', 1, false, 'sebzeler'],
  ['biber', '🫑', 'yiyecekler', 1, false, 'sebzeler'],
  ['mısır', '🌽', 'yiyecekler', 1, false, 'sebzeler'],
  ['soğan', '🧅', 'yiyecekler', 1, false, 'sebzeler'],
  // Seviye 2 (9 orta sebze)
  ['bezelye', '🫛', 'yiyecekler', 2, false, 'sebzeler'],
  ['marul', '🥬', 'yiyecekler', 2, false, 'sebzeler'],
  ['sarımsak', '🧄', 'yiyecekler', 2, false, 'sebzeler'],
  ['brokoli', '🥦', 'yiyecekler', 2, false, 'sebzeler'],
  ['ıspanak', '🥬', 'yiyecekler', 2, false, 'sebzeler'],
  ['kabak', '🥒', 'yiyecekler', 2, false, 'sebzeler'],
  ['patlıcan', '🍆', 'yiyecekler', 2, false, 'sebzeler'],
  ['lahana', '🥬', 'yiyecekler', 2, false, 'sebzeler'],
  ['mantar', '🍄', 'yiyecekler', 2, false, 'sebzeler'],
  // Seviye 3 (10 ileri sebze)
  ['karnabahar', '🥦', 'yiyecekler', 3, false, 'sebzeler'],
  ['taze fasulye', '🫛', 'yiyecekler', 3, false, 'sebzeler'],
  ['pırasa', '🌱', 'yiyecekler', 3, false, 'sebzeler'],
  ['turp', '🔴', 'yiyecekler', 3, false, 'sebzeler'],
  ['pancar', '🟣', 'yiyecekler', 3, false, 'sebzeler'],
  ['kereviz', '🥬', 'yiyecekler', 3, false, 'sebzeler'],
  ['balkabağı', '🎃', 'yiyecekler', 3, false, 'sebzeler'],
  ['bamya', '🫛', 'yiyecekler', 3, false, 'sebzeler'],
  ['maydanoz', '🌿', 'yiyecekler', 3, false, 'sebzeler'],
  // yiyecekler — yemekler (32 yemek: basitten zora — seviye 1 → 2 → 3)
  // Seviye 1 (12 temel günlük yemek)
  ['ekmek', '🍞', 'yiyecekler', 1, false, 'yemekler'],
  ['haşlanmış yumurta', '🥚', 'yiyecekler', 1, false, 'yemekler'],
  ['çorba', '🍲', 'yiyecekler', 1, false, 'yemekler'],
  ['makarna', '🍝', 'yiyecekler', 1, false, 'yemekler'],
  ['pilav', '🍚', 'yiyecekler', 1, false, 'yemekler'],
  ['köfte', '🧆', 'yiyecekler', 1, false, 'yemekler'],
  ['tavuk', '🍗', 'yiyecekler', 1, false, 'yemekler', 'tavuk-yemek'],
  ['pizza', '🍕', 'yiyecekler', 1, false, 'yemekler'],
  ['tost', '🥪', 'yiyecekler', 1, false, 'yemekler'],
  ['bal', '🍯', 'yiyecekler', 1, false, 'yemekler'],
  ['simit', '🥨', 'yiyecekler', 1, false, 'yemekler'],
  ['poğaça', '🥯', 'yiyecekler', 1, false, 'yemekler'],
  // Seviye 2 (11 orta yemek)
  ['peynir', '🧀', 'yiyecekler', 2, false, 'yemekler'],
  ['balık', '🐟', 'yiyecekler', 2, false, 'yemekler', 'balik-yemek'],
  ['pide', '🫓', 'yiyecekler', 2, false, 'yemekler'],
  ['börek', '🥐', 'yiyecekler', 2, false, 'yemekler'],
  ['sandviç', '🥪', 'yiyecekler', 2, false, 'yemekler'],
  ['hamburger', '🍔', 'yiyecekler', 2, false, 'yemekler'],
  ['patates kızartması', '🍟', 'yiyecekler', 2, false, 'yemekler'],
  ['tereyağı', '🧈', 'yiyecekler', 2, false, 'yemekler'],
  ['reçel', '🍓', 'yiyecekler', 2, false, 'yemekler'],
  ['sosis', '🌭', 'yiyecekler', 2, false, 'yemekler'],
  ['pankek', '🥞', 'yiyecekler', 2, false, 'yemekler'],
  // Seviye 3 (9 ileri / geleneksel yemek)
  ['menemen', '🍳', 'yiyecekler', 3, false, 'yemekler'],
  ['mantı', '🥟', 'yiyecekler', 3, false, 'yemekler'],
  ['kuru fasulye', '🫘', 'yiyecekler', 3, false, 'yemekler'],
  ['nohut', '🫘', 'yiyecekler', 3, false, 'yemekler'],
  ['biber dolması', '🫑', 'yiyecekler', 3, false, 'yemekler'],
  ['yaprak sarması', '🌿', 'yiyecekler', 3, false, 'yemekler'],
  ['bezelye yemeği', '🫛', 'yiyecekler', 3, false, 'yemekler'],
  ['gevrek', '🥣', 'yiyecekler', 3, false, 'yemekler'],
  ['omlet', '🍳', 'yiyecekler', 3, false, 'yemekler'],
  // yiyecekler — içecekler (7 içecek: basitten zora — seviye 1 → 2 → 3)
  ['su', '💧', 'yiyecekler', 1, false, 'icecekler'],
  ['süt', '🥛', 'yiyecekler', 1, false, 'icecekler'],
  ['ayran', '🥛', 'yiyecekler', 1, false, 'icecekler'],
  ['meyve suyu', '🧃', 'yiyecekler', 1, false, 'icecekler', undefined, ['portakal suyu']],
  ['limonata', '🍋', 'yiyecekler', 2, false, 'icecekler'],
  ['çay', '☕', 'yiyecekler', 2, false, 'icecekler'],
  ['ıhlamur', '🍵', 'yiyecekler', 3, false, 'icecekler'],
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
  ([text, emoji, category, level, wild, subCategory, idOverride, acceptedAnswers]) => ({
    id: idOverride ?? toWordId(text),
    text,
    emoji,
    category,
    ...(subCategory ? { subCategory } : {}),
    level,
    ...(acceptedAnswers?.length ? { acceptedAnswers } : {}),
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

const DEFAULT_ACCEPTED_BY_ID = new Map<string, string[]>(
  DEFAULT_WORDS.filter((w) => w.acceptedAnswers?.length).map((w) => [w.id, w.acceptedAnswers!]),
);

/** Kayıtlı kelimede henüz yoksa varsayılan kelimeden alt kategoriyi çözer. */
export function getWordSubCategory(word: Word): FoodSubcategoryId | undefined {
  return word.subCategory ?? DEFAULT_SUBCATEGORY_BY_ID.get(word.id);
}

/** Söyle etkinliğinde kelime için kabul edilen tüm geçerli cevapları döndürür. */
export function getAcceptedWordTexts(word: Word): string[] {
  const extras = word.acceptedAnswers ?? DEFAULT_ACCEPTED_BY_ID.get(word.id) ?? [];
  return Array.from(new Set([word.text, ...extras]));
}

/** Meyveler ve Sebzeler ayrımını döndürür. */
export function getProduceGroup(word: Word): 'fruit' | 'vegetable' | undefined {
  const sub = getWordSubCategory(word);
  if (sub === 'meyveler') return 'fruit';
  if (sub === 'sebzeler') return 'vegetable';
  return undefined;
}

export const DEFAULT_WORD_COUNT = DEFAULT_WORDS.length;
