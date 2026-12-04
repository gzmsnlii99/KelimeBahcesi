import type { SVGProps } from 'react';

type ArtProps = SVGProps<SVGSVGElement>;

const MEAL_IDS = [
  'corba',
  'makarna',
  'pilav',
  'kofte',
  'balik-yemek',
  'tavuk-yemek',
  'pizza',
  'pide',
  'borek',
  'tost',
  'sandvic',
  'menemen',
  'haslanmis-yumurta',
  'manti',
  'patates-kizartmasi',
  'kuru-fasulye',
  'nohut',
  'biber-dolmasi',
  'yaprak-sarmasi',
  'bezelye-yemegi',
  'hamburger',
  'bal',
  'tereyagi',
  'recel',
  'sosis',
  'gevrek',
  'pankek',
  'pogaca',
  'simit',
  'omlet',
  'su',
  'sut',
  'ayran',
  'meyve-suyu',
  'limonata',
  'ihlamur',
  'cay',
] as const;

function createMealArt(id: string): (props: ArtProps) => React.ReactElement {
  const src = `${import.meta.env.BASE_URL}meals/${id}.png`;
  return ({ className }: ArtProps) => (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={className ? `${className} meal-art-img` : 'meal-art-img'}
    />
  );
}

/** Kullanıcının paylaştığı görselden çıkarılan şeffaf arka planlı 21 yemek çizimi. */
export const MEAL_ART: Record<string, (props: ArtProps) => React.ReactElement> =
  Object.fromEntries(MEAL_IDS.map((id) => [id, createMealArt(id)]));
