import type { NewsletterCardContent } from '@/components/sections/Newsletter/layouts/NewsletterCard/NewsletterCard.types';

export const newsletterContent = {
  signup: {
    layout: 'card' as const,
    content: {
      heading: 'Get one big idea every Sunday, free',
      subheading: 'Practical performance tools for founders and leaders — sent to 40,000+ subscribers.',
      promiseHeading: 'The Promise:',
      promises: [
        'One field-tested idea you can use the same day',
        'No 3,000-word essays — a four-minute read, max',
        'The occasional tool, template, or playbook I actually use',
      ],
      placeholder: 'Enter your best email...',
      ctaLabel: 'Subscribe Now',
      socialProofStat: 'Joined by 40,000+ peers',
      socialProofQuote: '"The only email I read every single week." — Daniel B.',
      footnote: 'Safe. Private. No spam. Ever.',
    } satisfies NewsletterCardContent,
  },
};
