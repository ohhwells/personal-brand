import type { CTASharedContent } from '../../CTA.types';

export interface CTACenteredContent extends CTASharedContent {
  variant?: 'dark' | 'light' | 'warm';
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}
