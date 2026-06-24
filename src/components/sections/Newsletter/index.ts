import { NewsletterBand } from './layouts/NewsletterBand/NewsletterBand';
import { NewsletterBandDefaults } from './layouts/NewsletterBand/NewsletterBand.defaults';
import { NewsletterCard } from './layouts/NewsletterCard/NewsletterCard';
import { NewsletterCardDefaults } from './layouts/NewsletterCard/NewsletterCard.defaults';

export const NewsletterLayouts = {
  band: { component: NewsletterBand, defaults: NewsletterBandDefaults },
  card: { component: NewsletterCard, defaults: NewsletterCardDefaults },
} as const;

export type NewsletterLayoutKey = keyof typeof NewsletterLayouts;
