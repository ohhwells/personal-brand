import type { HeroSharedContent } from '../../Hero.types';

export interface HeroOverlayContent extends HeroSharedContent {
  eyebrow?: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}
