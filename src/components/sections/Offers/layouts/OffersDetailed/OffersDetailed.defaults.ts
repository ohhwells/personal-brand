import type { OffersDetailedContent } from './OffersDetailed.types';

const OUTCOME = '[SPECIFIC OUTCOME BULLET]';
const QUOTE =
  '"[A QUOTE OR TESTIMONIAL SPECIFIC TO THIS OFFER THAT HIGHLIGHTS THE VALUE PROPOSITION]"';

export const OffersDetailedDefaults: OffersDetailedContent = {
  items: [
    {
      name: '[OFFER NAME]',
      audience: '[WHO IT IS FOR] • [WHO IT IS NOT FOR]',
      achieveHeading: "What we'll achieve:",
      outcomes: [OUTCOME, OUTCOME, OUTCOME, OUTCOME],
      ctaLabel: 'Apply to Work Together',
      ctaHref: '/contact',
      testimonial: { quote: QUOTE, author: '[CLIENT NAME]', role: '[ROLE]' },
    },
    {
      name: '[OFFER NAME]',
      audience: '[WHO IT IS FOR] • [WHO IT IS NOT FOR]',
      achieveHeading: "What we'll achieve:",
      outcomes: [OUTCOME, OUTCOME, OUTCOME, OUTCOME],
      ctaLabel: 'Apply to Work Together',
      ctaHref: '/contact',
      testimonial: { quote: QUOTE, author: '[CLIENT NAME]', role: '[ROLE]' },
    },
  ],
};
