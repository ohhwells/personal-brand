import type { NewsletterCardContent } from './NewsletterCard.types';

export const NewsletterCardDefaults: NewsletterCardContent = {
  heading: 'Get [BENEFIT] every Sunday, free',
  subheading: 'Practical insights for [AUDIENCE] sent to [NUMBER]+ subscribers.',
  promiseHeading: 'The Promise:',
  promises: [
    '[SPECIFIC PROMISE OF WHAT THE READER WILL RECEIVE OR LEARN]',
    '[SPECIFIC PROMISE OF WHAT THE READER WILL RECEIVE OR LEARN]',
    '[SPECIFIC PROMISE OF WHAT THE READER WILL RECEIVE OR LEARN]',
  ],
  placeholder: 'Enter your best email...',
  ctaLabel: 'Subscribe Now',
  socialProofStat: 'Joined by [NUMBER]+ peers',
  socialProofQuote: '"The only email I read every single week." — [NAME]',
  footnote: 'Safe. Private. No Spam. Ever.',
};
