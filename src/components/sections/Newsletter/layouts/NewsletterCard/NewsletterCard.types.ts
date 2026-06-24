import type { NewsletterSharedContent } from '../../Newsletter.types';

export interface NewsletterCardContent extends NewsletterSharedContent {
  promiseHeading: string;
  promises: string[];
  placeholder: string;
  ctaLabel: string;
  socialProofStat: string;
  socialProofQuote: string;
  footnote?: string;
}
