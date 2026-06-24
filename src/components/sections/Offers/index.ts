import { OffersDetailed } from './layouts/OffersDetailed/OffersDetailed';
import { OffersDetailedDefaults } from './layouts/OffersDetailed/OffersDetailed.defaults';

export const OffersLayouts = {
  detailed: { component: OffersDetailed, defaults: OffersDetailedDefaults },
} as const;

export type OffersLayoutKey = keyof typeof OffersLayouts;
