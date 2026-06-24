import type { HeroSharedContent } from '../../Hero.types';

export interface HeroSplitContent extends HeroSharedContent {
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageUrl?: string;
  imageLabel?: string;
}
