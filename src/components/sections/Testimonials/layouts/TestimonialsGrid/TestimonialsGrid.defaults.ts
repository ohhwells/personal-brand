import type { TestimonialsGridContent } from './TestimonialsGrid.types';

const QUOTE =
  '[THIS IS A QUOTE FROM A RELEVANT STAKEHOLDER OR CLIENT HIGHLIGHTING THE IMPACT OF THE WORK]';

export const TestimonialsGridDefaults: TestimonialsGridContent = {
  logos: [{ label: '[LOGO]' }, { label: '[LOGO]' }, { label: '[LOGO]' }, { label: '[LOGO]' }],
  items: [
    { quote: QUOTE, author: '[CLIENT NAME]', role: '[TITLE / COMPANY]' },
    { quote: QUOTE, author: '[CLIENT NAME]', role: '[TITLE / COMPANY]' },
  ],
};
