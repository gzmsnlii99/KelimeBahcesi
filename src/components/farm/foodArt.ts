import type { ReactElement, SVGProps } from 'react';
import type { FarmFoodId } from '../../data/farm';
import {
  Bugday,
  Cicek,
  Cimen,
  Ekmek,
  Havuc,
  Kemik,
  Misir,
  MisirTanesi,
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
  misirTanesi: MisirTanesi,
  yosun: Yosun,
  bugday: Bugday,
  cicek: Cicek,
};
