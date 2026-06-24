import { FAQAccordion } from './layouts/FAQAccordion/FAQAccordion';
import { FAQAccordionDefaults } from './layouts/FAQAccordion/FAQAccordion.defaults';

export const FAQLayouts = {
  accordion: { component: FAQAccordion, defaults: FAQAccordionDefaults },
} as const;

export type FAQLayoutKey = keyof typeof FAQLayouts;
