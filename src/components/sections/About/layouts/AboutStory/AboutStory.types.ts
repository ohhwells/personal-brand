import type { AboutSharedContent } from '../../About.types';

export interface AboutStoryContent extends AboutSharedContent {
  imageUrl?: string;
  imageLabel?: string;
  trackRecord: { heading: string; items: string[] };
  humanFacts: { heading: string; items: string[] };
}
