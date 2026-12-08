import { shuffle } from '../lib/activity';
import { getWordSubCategory, type Word } from './words';

export type CharacterAgeGroup = 'child' | 'teen' | 'young' | 'adult' | 'senior';
export type CharacterGender = 'female' | 'male';
export type HairStyle =
  | 'pigtails'
  | 'messy'
  | 'curly-bob'
  | 'cap-short'
  | 'headband-bob'
  | 'afro'
  | 'long-wave'
  | 'quiff'
  | 'hijab'
  | 'fade'
  | 'high-bun'
  | 'side-part'
  | 'sleek-mid'
  | 'swept-back'
  | 'silver-curl'
  | 'receding'
  | 'granny-bun'
  | 'flat-cap'
  | 'braids'
  | 'bangs';

export type OutfitStyle =
  | 'tee'
  | 'hoodie'
  | 'sweater'
  | 'polo'
  | 'cardigan'
  | 'shirt'
  | 'overalls'
  | 'blouse';

export type FacialHair = 'none' | 'stubble' | 'mustache' | 'beard' | 'elder-mustache';

export interface RestaurantCharacter {
  id: string;
  name: string;
  ageLabel: string;
  ageGroup: CharacterAgeGroup;
  gender: CharacterGender;
  skin: string;
  skinShadow: string;
  cheek: string;
  hairStyle: HairStyle;
  hairColor: string;
  headwearColor?: string;
  outfitStyle: OutfitStyle;
  outfitColor: string;
  outfitAccent: string;
  glasses?: 'round' | 'square';
  freckles?: boolean;
  earrings?: boolean;
  headphones?: boolean;
  facialHair?: FacialHair;
  greeting: string;
}

/**
 * Restoran oyunu için 20 farklı insan karakteri.
 * Yaş, cinsiyet, ten rengi, saç stili, kıyafet ve aksesuar açısından çeşitlidir.
 */
export const RESTAURANT_CHARACTERS: readonly RestaurantCharacter[] = [
  {
    id: 'elif',
    name: 'Elif',
    ageLabel: '6 yaş',
    ageGroup: 'child',
    gender: 'female',
    skin: '#F9D6BD',
    skinShadow: '#E7B998',
    cheek: '#F69C97',
    hairStyle: 'pigtails',
    hairColor: '#5B3722',
    headwearColor: '#F472B6',
    outfitStyle: 'tee',
    outfitColor: '#FBBF24',
    outfitAccent: '#FEF3C7',
    greeting: 'Merhaba! Karnım çok acıktı.',
  },
  {
    id: 'kerem',
    name: 'Kerem',
    ageLabel: '7 yaş',
    ageGroup: 'child',
    gender: 'male',
    skin: '#F1C7A5',
    skinShadow: '#DBA880',
    cheek: '#EE958B',
    hairStyle: 'messy',
    hairColor: '#6D4329',
    outfitStyle: 'hoodie',
    outfitColor: '#34D399',
    outfitAccent: '#065F46',
    freckles: true,
    greeting: 'Selam! Bugün menüde ne var?',
  },
  {
    id: 'zeynep',
    name: 'Zeynep',
    ageLabel: '9 yaş',
    ageGroup: 'child',
    gender: 'female',
    skin: '#D99E76',
    skinShadow: '#BE8058',
    cheek: '#E27D76',
    hairStyle: 'curly-bob',
    hairColor: '#231B1A',
    outfitStyle: 'sweater',
    outfitColor: '#A78BFA',
    outfitAccent: '#EDE9FE',
    glasses: 'round',
    greeting: 'Merhaba! Güzel bir şeyler seçelim.',
  },
  {
    id: 'mert',
    name: 'Mert',
    ageLabel: '8 yaş',
    ageGroup: 'child',
    gender: 'male',
    skin: '#FCE0CA',
    skinShadow: '#E8BE9E',
    cheek: '#F59B92',
    hairStyle: 'cap-short',
    hairColor: '#C2532B',
    headwearColor: '#3B82F6',
    outfitStyle: 'tee',
    outfitColor: '#FB923C',
    outfitAccent: '#FFEDD5',
    freckles: true,
    greeting: 'Hey! Oyun sonrası çok acıktım.',
  },
  {
    id: 'defne',
    name: 'Defne',
    ageLabel: '5 yaş',
    ageGroup: 'child',
    gender: 'female',
    skin: '#FDE3CF',
    skinShadow: '#EAC3A8',
    cheek: '#F79FA2',
    hairStyle: 'headband-bob',
    hairColor: '#E5B24C',
    headwearColor: '#EF4444',
    outfitStyle: 'blouse',
    outfitColor: '#5EEAD4',
    outfitAccent: '#CCFBF1',
    greeting: 'Merhaba! Yemeğimi sabırsızlıkla bekliyorum.',
  },
  {
    id: 'yusuf',
    name: 'Yusuf',
    ageLabel: '10 yaş',
    ageGroup: 'child',
    gender: 'male',
    skin: '#9C6644',
    skinShadow: '#7D4E31',
    cheek: '#C86D61',
    hairStyle: 'afro',
    hairColor: '#1E1818',
    outfitStyle: 'polo',
    outfitColor: '#38BDF8',
    outfitAccent: '#0369A1',
    greeting: 'Merhaba şef! Sipariş vermeye hazırım.',
  },
  {
    id: 'selin',
    name: 'Selin',
    ageLabel: '16 yaş',
    ageGroup: 'teen',
    gender: 'female',
    skin: '#F5CEB2',
    skinShadow: '#DFB08F',
    cheek: '#F09792',
    hairStyle: 'long-wave',
    hairColor: '#8B5E3C',
    outfitStyle: 'cardigan',
    outfitColor: '#4F46E5',
    outfitAccent: '#E0E7FF',
    earrings: true,
    greeting: 'İyi günler! Lezzetli bir öğle yemeği istiyorum.',
  },
  {
    id: 'emre',
    name: 'Emre',
    ageLabel: '17 yaş',
    ageGroup: 'teen',
    gender: 'male',
    skin: '#EBC09C',
    skinShadow: '#D0A079',
    cheek: '#E48D84',
    hairStyle: 'quiff',
    hairColor: '#2B221E',
    outfitStyle: 'hoodie',
    outfitColor: '#64748B',
    outfitAccent: '#F1F5F9',
    headphones: true,
    greeting: 'Selam! Harika lezzetler denemek istiyorum.',
  },
  {
    id: 'ayse',
    name: 'Ayşe',
    ageLabel: '24 yaş',
    ageGroup: 'young',
    gender: 'female',
    skin: '#F4CFB4',
    skinShadow: '#DFB293',
    cheek: '#EE9793',
    hairStyle: 'hijab',
    hairColor: '#4B2E1E',
    headwearColor: '#34A87F',
    outfitStyle: 'blouse',
    outfitColor: '#FEF3C7',
    outfitAccent: '#10B981',
    greeting: 'Hoş bulduk! Siparişimi söyleyeyim.',
  },
  {
    id: 'burak',
    name: 'Burak',
    ageLabel: '26 yaş',
    ageGroup: 'young',
    gender: 'male',
    skin: '#ECC19D',
    skinShadow: '#D2A17B',
    cheek: '#E59188',
    hairStyle: 'fade',
    hairColor: '#2E231D',
    outfitStyle: 'shirt',
    outfitColor: '#60A5FA',
    outfitAccent: '#1E3A8A',
    glasses: 'square',
    facialHair: 'stubble',
    greeting: 'Merhaba! Bugün ne tavsiye edersiniz?',
  },
  {
    id: 'deniz',
    name: 'Deniz',
    ageLabel: '32 yaş',
    ageGroup: 'adult',
    gender: 'female',
    skin: '#FAD9C1',
    skinShadow: '#E5BA9A',
    cheek: '#F59995',
    hairStyle: 'high-bun',
    hairColor: '#B84A27',
    headwearColor: '#F59E0B',
    outfitStyle: 'blouse',
    outfitColor: '#059669',
    outfitAccent: '#D1FAE5',
    earrings: true,
    greeting: 'İyi çalışmalar! Güzel bir masa seçtim.',
  },
  {
    id: 'can',
    name: 'Can',
    ageLabel: '35 yaş',
    ageGroup: 'adult',
    gender: 'male',
    skin: '#D69B72',
    skinShadow: '#B87C53',
    cheek: '#DF7F77',
    hairStyle: 'side-part',
    hairColor: '#241D1B',
    outfitStyle: 'shirt',
    outfitColor: '#EF4444',
    outfitAccent: '#7F1D1D',
    facialHair: 'mustache',
    greeting: 'Kolay gelsin! Acıktım doğrusu.',
  },
  {
    id: 'merve',
    name: 'Merve',
    ageLabel: '38 yaş',
    ageGroup: 'adult',
    gender: 'female',
    skin: '#F2CAAB',
    skinShadow: '#D8A986',
    cheek: '#EE9390',
    hairStyle: 'sleek-mid',
    hairColor: '#1F1A1C',
    outfitStyle: 'sweater',
    outfitColor: '#FB7185',
    outfitAccent: '#FFE4E6',
    earrings: true,
    greeting: 'Merhaba! Çok özenli bir restoranmış.',
  },
  {
    id: 'ahmet',
    name: 'Ahmet',
    ageLabel: '42 yaş',
    ageGroup: 'adult',
    gender: 'male',
    skin: '#EEC4A3',
    skinShadow: '#D4A582',
    cheek: '#E69188',
    hairStyle: 'swept-back',
    hairColor: '#4E3728',
    outfitStyle: 'sweater',
    outfitColor: '#1E40AF',
    outfitAccent: '#E2E8F0',
    glasses: 'square',
    facialHair: 'beard',
    greeting: 'Merhabalar! Hazırsanız sipariş vereyim.',
  },
  {
    id: 'gulsen',
    name: 'Gülşen',
    ageLabel: '52 yaş',
    ageGroup: 'adult',
    gender: 'female',
    skin: '#DFAA84',
    skinShadow: '#C28B65',
    cheek: '#E28680',
    hairStyle: 'silver-curl',
    hairColor: '#5F5658',
    outfitStyle: 'cardigan',
    outfitColor: '#9F1239',
    outfitAccent: '#FCE7F3',
    earrings: true,
    greeting: 'Merhaba yavrum! Şöyle güzel bir sofra kuralım.',
  },
  {
    id: 'tarik',
    name: 'Tarık',
    ageLabel: '55 yaş',
    ageGroup: 'adult',
    gender: 'male',
    skin: '#ECC19E',
    skinShadow: '#D0A17B',
    cheek: '#E59086',
    hairStyle: 'receding',
    hairColor: '#6B6870',
    outfitStyle: 'cardigan',
    outfitColor: '#78350F',
    outfitAccent: '#FDE68A',
    facialHair: 'mustache',
    greeting: 'Selamlar! Bakalım elinizden neler çıkıyor.',
  },
  {
    id: 'fatma-nine',
    name: 'Fatma Nine',
    ageLabel: '68 yaş',
    ageGroup: 'senior',
    gender: 'female',
    skin: '#F5D2BA',
    skinShadow: '#DCB297',
    cheek: '#F29A97',
    hairStyle: 'granny-bun',
    hairColor: '#E5E7EB',
    headwearColor: '#F8FAFC',
    outfitStyle: 'cardigan',
    outfitColor: '#7C3AED',
    outfitAccent: '#EDE9FE',
    glasses: 'round',
    greeting: 'Hoş bulduk kuzum! Neşen daim olsun.',
  },
  {
    id: 'hasan-dede',
    name: 'Hasan Dede',
    ageLabel: '72 yaş',
    ageGroup: 'senior',
    gender: 'male',
    skin: '#DFAB86',
    skinShadow: '#C08B66',
    cheek: '#E18881',
    hairStyle: 'flat-cap',
    hairColor: '#E2E8F0',
    headwearColor: '#57534E',
    outfitStyle: 'cardigan',
    outfitColor: '#D97706',
    outfitAccent: '#FEF3C7',
    facialHair: 'elder-mustache',
    greeting: 'Merhaba evladım! Güzel yemekler yiyelim.',
  },
  {
    id: 'ayla',
    name: 'Ayla',
    ageLabel: '11 yaş',
    ageGroup: 'child',
    gender: 'female',
    skin: '#845236',
    skinShadow: '#683E26',
    cheek: '#B86259',
    hairStyle: 'braids',
    hairColor: '#191415',
    headwearColor: '#FACC15',
    outfitStyle: 'overalls',
    outfitColor: '#FACC15',
    outfitAccent: '#FFFFFF',
    greeting: 'Selam! Çok acıktım, hemen başlayalım.',
  },
  {
    id: 'ozan',
    name: 'Ozan',
    ageLabel: '4 yaş',
    ageGroup: 'child',
    gender: 'male',
    skin: '#FBE0CC',
    skinShadow: '#E5BFA4',
    cheek: '#F79D98',
    hairStyle: 'bangs',
    hairColor: '#D99B38',
    outfitStyle: 'overalls',
    outfitColor: '#2563EB',
    outfitAccent: '#F8FAFC',
    greeting: 'Baybay değil merhaba! Yemek istiyorum!',
  },
] as const;

export interface DifficultyConfig {
  tier: number;
  label: string;
  foodCount: number;
  drinkCount: 1;
  foodDistractors: number;
  drinkDistractors: number;
  maxWordLevel: 1 | 2 | 3;
}

/** Tamamlanan sipariş sayısına göre kolaydan zora kademe ayarları. */
export function getRestaurantDifficulty(completedOrders: number): DifficultyConfig {
  if (completedOrders < 2) {
    return {
      tier: 1,
      label: 'Kolay',
      foodCount: 1,
      drinkCount: 1,
      foodDistractors: 1,
      drinkDistractors: 1,
      maxWordLevel: 1,
    };
  }
  if (completedOrders < 4) {
    return {
      tier: 2,
      label: 'Başlangıç',
      foodCount: 1,
      drinkCount: 1,
      foodDistractors: 2,
      drinkDistractors: 2,
      maxWordLevel: 2,
    };
  }
  if (completedOrders < 6) {
    return {
      tier: 3,
      label: 'Orta',
      foodCount: 2,
      drinkCount: 1,
      foodDistractors: 4,
      drinkDistractors: 1,
      maxWordLevel: 2,
    };
  }
  if (completedOrders < 8) {
    return {
      tier: 4,
      label: 'Usta',
      foodCount: 2,
      drinkCount: 1,
      foodDistractors: 5,
      drinkDistractors: 2,
      maxWordLevel: 3,
    };
  }
  return {
    tier: 5,
    label: 'Şef',
    foodCount: 3,
    drinkCount: 1,
    foodDistractors: 6,
    drinkDistractors: 2,
    maxWordLevel: 3,
  };
}

export interface RestaurantOrder {
  orderNumber: number;
  difficulty: DifficultyConfig;
  foods: Word[];
  drink: Word;
  trayItems: Word[];
  speechText: string;
}

function pickRotating(
  pool: Word[],
  count: number,
  recentIds: Set<string>,
  excludeIds: Set<string>,
): Word[] {
  const available = pool.filter((w) => !excludeIds.has(w.id));
  const fresh = shuffle(available.filter((w) => !recentIds.has(w.id)));
  const fallback = shuffle(available.filter((w) => recentIds.has(w.id)));
  return [...fresh, ...fallback].slice(0, count);
}

/** Türkçe yazım kuralına göre cümlenin ilk harfini büyük yapar. */
export function capitalizeSentenceTr(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  return trimmed.slice(0, 1).toLocaleUpperCase('tr-TR') + trimmed.slice(1);
}

/** Sipariş kalemlerinden yazım kurallarına uygun, doğal Türkçe sipariş cümlesi üretir. */
export function buildOrderSpeechText(foods: Word[], drink: Word): string {
  const items = [...foods.map((f) => f.text), drink.text];
  if (items.length === 1) return capitalizeSentenceTr(`${items[0]} istiyorum.`);
  const head = items.slice(0, -1).join(', ');
  const tail = items[items.length - 1];
  return capitalizeSentenceTr(`${head} ve ${tail} istiyorum.`);
}

/** Sadece henüz teslim edilmeyen ürünlerin listesini üretir (küçük harf liste). */
export function buildRemainingSpeechText(foods: Word[], drink: Word | null): string {
  const parts = [...foods.map((f) => f.text), ...(drink ? [drink.text] : [])];
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0];
  return `${parts.slice(0, -1).join(', ')} ve ${parts[parts.length - 1]}`;
}

/** Kalan ürünler için baş harfi büyük hatırlatma cümlesi üretir. */
export function buildOrderReminderText(foods: Word[], drink: Word | null): string {
  const list = buildRemainingSpeechText(foods, drink);
  return list ? capitalizeSentenceTr(`${list} istiyorum.`) : '';
}

/**
 * Her siparişte yiyecekler ve içecekler kategorisinin tüm ürün havuzundan
 * kolaydan zora doğru + yanıltıcı kartlar seçer; her turda seçenekler değişir.
 */
export function generateRestaurantOrder(
  allWords: Word[],
  orderNumber: number,
  completedOrders: number,
  recentOrderIds: string[],
  recentTrayIds: string[],
): RestaurantOrder | null {
  const difficulty = getRestaurantDifficulty(completedOrders);
  const ediblePool = allWords.filter((w) => !w.hidden && w.category === 'yiyecekler');
  const allFoods = ediblePool.filter((w) => getWordSubCategory(w) !== 'icecekler');
  const allDrinks = ediblePool.filter((w) => getWordSubCategory(w) === 'icecekler');

  if (!allFoods.length || !allDrinks.length) return null;

  const levelFoods = allFoods.filter((w) => w.level <= difficulty.maxWordLevel);
  const levelDrinks = allDrinks.filter((w) => w.level <= difficulty.maxWordLevel);

  const foodTargetPool = levelFoods.length >= difficulty.foodCount ? levelFoods : allFoods;
  const drinkTargetPool = levelDrinks.length >= 1 ? levelDrinks : allDrinks;

  const recentOrderSet = new Set(recentOrderIds);
  const recentTraySet = new Set(recentTrayIds);

  const foods = pickRotating(foodTargetPool, difficulty.foodCount, recentOrderSet, new Set());
  const usedIds = new Set(foods.map((f) => f.id));

  const [drink] = pickRotating(drinkTargetPool, 1, recentOrderSet, usedIds);
  if (!drink) return null;
  usedIds.add(drink.id);

  // Yanıltıcı yemekler ve içecekler her siparişte farklı gelir.
  const foodDistractorPool =
    levelFoods.length >= difficulty.foodCount + difficulty.foodDistractors
      ? levelFoods
      : allFoods;
  const drinkDistractorPool =
    levelDrinks.length >= 1 + difficulty.drinkDistractors ? levelDrinks : allDrinks;

  const wrongFoods = pickRotating(
    foodDistractorPool,
    difficulty.foodDistractors,
    recentTraySet,
    usedIds,
  );
  wrongFoods.forEach((w) => usedIds.add(w.id));

  const wrongDrinks = pickRotating(
    drinkDistractorPool,
    difficulty.drinkDistractors,
    recentTraySet,
    usedIds,
  );

  const trayItems = shuffle([...foods, drink, ...wrongFoods, ...wrongDrinks]);

  return {
    orderNumber,
    difficulty,
    foods,
    drink,
    trayItems,
    speechText: buildOrderSpeechText(foods, drink),
  };
}
