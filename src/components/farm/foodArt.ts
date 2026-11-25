import type { ReactElement, SVGProps } from 'react';
import type { FarmFoodId } from '../../data/farm';
import {
  Cicek,
  Cimen,
  Ekmek,
  Havuc,
  Kemik,
  Misir,
  Ot,
  Yaprak,
  Yem,
  Yosun,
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
  ekmek: Ekmek,
  misir: Misir,
  yaprak: Yaprak,
  kemik: Kemik,
  yosun: Yosun,
  cicek: Cicek,
};
