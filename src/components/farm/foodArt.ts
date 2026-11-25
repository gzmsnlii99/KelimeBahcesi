import type { ReactElement, SVGProps } from 'react';
import type { FarmFoodId } from '../../data/farm';
import {
  Cicek,
  Cimen,
  Havuc,
  Kemik,
  Misir,
  Ot,
  Solucan,
  Yaprak,
  Yem,
} from './FarmFoodArt';

/** Yiyecek kimliği → çizim. */
export const FARM_FOOD_ART: Record<
  FarmFoodId,
  (props: SVGProps<SVGSVGElement>) => ReactElement
> = {
  yem: Yem,
  ot: Ot,
  cimen: Cimen,
  havuc: Havuc,
  solucan: Solucan,
  misir: Misir,
  yaprak: Yaprak,
  kemik: Kemik,
  cicek: Cicek,
};
