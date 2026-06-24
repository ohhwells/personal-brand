import { PodcastGrid } from './layouts/PodcastGrid/PodcastGrid';
import { PodcastGridDefaults } from './layouts/PodcastGrid/PodcastGrid.defaults';

export const PodcastLayouts = {
  grid: { component: PodcastGrid, defaults: PodcastGridDefaults },
} as const;

export type PodcastLayoutKey = keyof typeof PodcastLayouts;
