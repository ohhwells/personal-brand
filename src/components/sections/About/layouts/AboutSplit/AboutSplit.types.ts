import type { AboutSharedContent } from '../../About.types';

export interface AboutSplitContent extends AboutSharedContent {
  eyebrow?: string;
  imageUrl?: string;
  imageLabel?: string;
  imagePosition?: 'left' | 'right';
  ctaLabel?: string;
  ctaHref?: string;
}
