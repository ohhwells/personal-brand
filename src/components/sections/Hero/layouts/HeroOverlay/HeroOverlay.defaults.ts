import type { HeroOverlayContent } from './HeroOverlay.types';

export const HeroOverlayDefaults: HeroOverlayContent = {
  eyebrow: '[WHAT YOU DO]',
  headline: 'Helping [AUDIENCE] [MISSION]',
  subheadline:
    "I'm [YOUR NAME]. Every week I share [content] for [AUDIENCE] to help you build a better future.",
  imageUrl:
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2000&q=80',
  ctaLabel: 'Join the Newsletter',
  ctaHref: '/newsletter',
  secondaryCtaLabel: 'Start Here',
  secondaryCtaHref: '/about',
};
