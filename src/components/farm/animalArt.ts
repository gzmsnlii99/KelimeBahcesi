import type { ReactElement, SVGProps } from 'react';
import {
  Bee,
  Chick,
  Chicken,
  Cow,
  Dog,
  Duck,
  Fish,
  Goat,
  Horse,
  Rabbit,
  Rooster,
  Sheep,
  Turkey,
} from './FarmAnimalArt';

/**
 * Hayvan kimliği → tam gövde çizimi.
 * Ayrı dosyada: FarmAnimalArt yalnızca bileşen, bu dosya yalnızca eşleme dışa aktarır.
 */
export const FARM_ANIMAL_ART: Record<
  string,
  (props: SVGProps<SVGSVGElement>) => ReactElement
> = {
  tavuk: Chicken,
  inek: Cow,
  koyun: Sheep,
  at: Horse,
  ordek: Duck,
  horoz: Rooster,
  keci: Goat,
  kopek: Dog,
  civciv: Chick,
  balik: Fish,
  hindi: Turkey,
  tavsan: Rabbit,
  ari: Bee,
};
