import type { HeroCenteredContent } from '@/components/sections/Hero/layouts/HeroCentered/HeroCentered.types';
import type { AboutStoryContent } from '@/components/sections/About/layouts/AboutStory/AboutStory.types';
import type { NewsletterBandContent } from '@/components/sections/Newsletter/layouts/NewsletterBand/NewsletterBand.types';

const STORY = [
  'I learned about performance the hard way. At 26 I was a nationally ranked 800m runner with a scholarship, a training plan, and a stress fracture I refused to rest. I ran through it until my body made the decision for me.',
  'The comeback taught me more than the winning ever did. I moved from sport into the startup world and watched brilliant founders make the exact mistake I had — treating themselves like machines that should never need maintenance. I burned out a second time before I finally listened.',
  'Now I help people perform at the edge of their ability, sustainably. My work blends sports science, behavioral psychology, and a decade of coaching to answer one question: how do you do your best work for decades, not just quarters?',
];

export const aboutContent = {
  hero: {
    layout: 'centered' as const,
    content: {
      eyebrow: 'My Story',
      headline: 'From burnout to breakthrough',
      subheadline: 'The journey from a hospital bed to coaching some of the most driven people on the planet.',
    } satisfies HeroCenteredContent,
  },
  story: {
    layout: 'story' as const,
    content: {
      heading: '',
      body: STORY.join('\n\n'),
      imageUrl:
        'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80',
      imageLabel: 'Personal photo',
      trackRecord: {
        heading: 'The Track Record',
        items: [
          'Coached 500+ founders, athletes, and executives',
          '2x TEDx speaker · 40,000+ newsletter subscribers',
          'Former national-level 800m runner',
          'Featured in Forbes, Inc., and Fast Company',
        ],
      },
      humanFacts: {
        heading: 'A few human facts:',
        items: [
          'Still runs every morning — slowly, on purpose.',
          'Makes a genuinely excellent espresso.',
          'Lives in Lisbon with two very lazy greyhounds.',
        ],
      },
    } satisfies AboutStoryContent,
  },
  newsletter: {
    layout: 'band' as const,
    content: {
      heading: 'Join the tribe',
      subheading: 'Meet 40,000+ founders and leaders. No fluff, no spam.',
      placeholder: 'Your email address',
      ctaLabel: 'Sign up',
      footnote: 'Join the community. Unsubscribe at any time.',
    } satisfies NewsletterBandContent,
  },
};
