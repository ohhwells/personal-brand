import { AboutSplit } from './layouts/AboutSplit/AboutSplit';
import { AboutSplitDefaults } from './layouts/AboutSplit/AboutSplit.defaults';
import { AboutStory } from './layouts/AboutStory/AboutStory';
import { AboutStoryDefaults } from './layouts/AboutStory/AboutStory.defaults';

export const AboutLayouts = {
  split: { component: AboutSplit, defaults: AboutSplitDefaults },
  story: { component: AboutStory, defaults: AboutStoryDefaults },
} as const;

export type AboutLayoutKey = keyof typeof AboutLayouts;
