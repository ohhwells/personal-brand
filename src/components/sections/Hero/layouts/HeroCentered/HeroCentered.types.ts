import type { HeroSharedContent } from '../../Hero.types';

export interface HeroCenteredContent extends HeroSharedContent {
  eyebrow?: string;
  ctaLabel?: string;
  ctaHref?: string;
}
