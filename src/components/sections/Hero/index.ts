import { HeroSplit } from './layouts/HeroSplit/HeroSplit';
import { HeroSplitDefaults } from './layouts/HeroSplit/HeroSplit.defaults';
import { HeroCentered } from './layouts/HeroCentered/HeroCentered';
import { HeroCenteredDefaults } from './layouts/HeroCentered/HeroCentered.defaults';
import { HeroMinimal } from './layouts/HeroMinimal/HeroMinimal';
import { HeroMinimalDefaults } from './layouts/HeroMinimal/HeroMinimal.defaults';
import { HeroOverlay } from './layouts/HeroOverlay/HeroOverlay';
import { HeroOverlayDefaults } from './layouts/HeroOverlay/HeroOverlay.defaults';

export const HeroLayouts = {
  split: { component: HeroSplit, defaults: HeroSplitDefaults },
  centered: { component: HeroCentered, defaults: HeroCenteredDefaults },
  minimal: { component: HeroMinimal, defaults: HeroMinimalDefaults },
  overlay: { component: HeroOverlay, defaults: HeroOverlayDefaults },
} as const;

export type HeroLayoutKey = keyof typeof HeroLayouts;
