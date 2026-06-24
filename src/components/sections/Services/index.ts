import { ServicesCards } from './layouts/ServicesCards/ServicesCards';
import { ServicesCardsDefaults } from './layouts/ServicesCards/ServicesCards.defaults';

export const ServicesLayouts = {
  cards: { component: ServicesCards, defaults: ServicesCardsDefaults },
} as const;

export type ServicesLayoutKey = keyof typeof ServicesLayouts;
