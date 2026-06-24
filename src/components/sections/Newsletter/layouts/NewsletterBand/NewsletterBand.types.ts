import type { NewsletterSharedContent } from '../../Newsletter.types';

export interface NewsletterBandContent extends NewsletterSharedContent {
  placeholder: string;
  ctaLabel: string;
  footnote?: string;
}
