export type CategoryId =
  | 'hayvanlar'
  | 'yiyecekler'
  | 'tasitlar'
  | 'giysiler'
  | 'ev'
  | 'doga';

export interface Category {
  id: CategoryId;
  name: string;
  emoji: string;
  gardenZone: string;
  colors: {
    ground: string;
    accent: string;
  };
}

export const CATEGORIES: Category[] = [
  {
    id: 'hayvanlar',
    name: 'Hayvanlar',
    emoji: '🐾',
    gardenZone: 'Çiftlik',
    colors: { ground: '#FFD9B3', accent: '#F4A259' },
  },
  {
    id: 'yiyecekler',
    name: 'Yiyecekler ve İçecekler',
    emoji: '🍎',
    gardenZone: 'Meyve Bahçesi',
    colors: { ground: '#FFD6D6', accent: '#F28B82' },
  },
  {
    id: 'tasitlar',
    name: 'Taşıtlar',
    emoji: '🚗',
    gardenZone: 'Küçük Kasaba Yolu',
    colors: { ground: '#CDE7F7', accent: '#5DA9E9' },
  },
  {
    id: 'giysiler',
    name: 'Giysiler',
    emoji: '👕',
    gardenZone: 'Çamaşır İpi',
    colors: { ground: '#E6D9F5', accent: '#A98BD6' },
  },
  {
    id: 'ev',
    name: 'Ev Eşyaları',
    emoji: '🏠',
    gardenZone: 'Bahçe Evi',
    colors: { ground: '#FFF2B3', accent: '#E8C547' },
  },
  {
    id: 'doga',
    name: 'Doğa',
    emoji: '🌈',
    gardenZone: 'Gökyüzü ve Çayır',
    colors: { ground: '#CFEFD9', accent: '#6CC08B' },
  },
];

export type FoodSubcategoryId = 'meyveler' | 'sebzeler' | 'yemekler' | 'icecekler';

export interface FoodSubcategory {
  id: FoodSubcategoryId;
  name: string;
  emoji: string;
  ground: string;
}

export const FOOD_SUBCATEGORIES: FoodSubcategory[] = [
  {
    id: 'meyveler',
    name: 'Meyveler',
    emoji: '🍎',
    ground: '#FFE0E0',
  },
  {
    id: 'sebzeler',
    name: 'Sebzeler',
    emoji: '🥕',
    ground: '#E4F5D8',
  },
  {
    id: 'yemekler',
    name: 'Yemekler',
    emoji: '🍲',
    ground: '#FFE8CC',
  },
  {
    id: 'icecekler',
    name: 'İçecekler',
    emoji: '🥛',
    ground: '#E0F2FF',
  },
];

export const FOOD_SUBCATEGORY_BY_ID: Record<FoodSubcategoryId, FoodSubcategory> =
  Object.fromEntries(FOOD_SUBCATEGORIES.map((s) => [s.id, s])) as Record<
    FoodSubcategoryId,
    FoodSubcategory
  >;

export const CATEGORY_BY_ID: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

/** Kategori anahtarından ("yiyecekler" veya "yiyecekler:meyveler") okunabilir etiket üretir. */
export function formatCategoryKeyLabel(key?: string): string {
  if (!key || key === 'all') return 'Tüm Kategoriler';
  const [catId, subId] = key.split(':');
  const catName = CATEGORY_BY_ID[catId as CategoryId]?.name;
  if (!catName) return key;
  if (!subId) return catName;
  const subName =
    FOOD_SUBCATEGORY_BY_ID[subId as FoodSubcategoryId]?.name ??
    (subId === 'meyve-sebze' ? 'Meyveler ve Sebzeler' : undefined);
  return subName ? `${catName} · ${subName}` : catName;
}
