import type { HeroMinimalContent } from '@/components/sections/Hero/layouts/HeroMinimal/HeroMinimal.types';
import type { PodcastGridContent } from '@/components/sections/Podcast/layouts/PodcastGrid/PodcastGrid.types';

const U = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

export const podcastContent = {
  hero: {
    layout: 'minimal' as const,
    content: {
      eyebrow: 'The Podcast',
      headline: 'The Momentum Lab',
      subheadline:
        'Conversations with world-class performers on how they think, train, and recover. New episodes every week.',
    } satisfies HeroMinimalContent,
  },
  episodes: {
    layout: 'grid' as const,
    content: {
      heading: 'Latest episodes',
      episodes: [
        {
          label: 'Episode 1: The Burnout Paradox',
          hook: "Why the people most at risk are the ones who think they're immune.",
          thumbnailUrl: U('1590602847861-f357a9332bbc'),
        },
        {
          label: 'Episode 2: Train Like You Mean It',
          hook: 'An Olympic coach on building focus the way you build muscle.',
          thumbnailUrl: U('1598550476439-6847785fcea6'),
        },
        {
          label: 'Episode 3: The 4 PM Rule',
          hook: 'A simple routine that protects your best energy for what matters.',
          thumbnailUrl: U('1531746020798-e6953c6e8e04'),
        },
        {
          label: 'Episode 4: Recovery Is a Skill',
          hook: 'What elite athletes know about rest that the rest of us ignore.',
          thumbnailUrl: U('1486312338219-ce68d2c6f44d'),
        },
        {
          label: 'Episode 5: Decisions Under Fire',
          hook: "How top operators stay clear-headed when everything's on fire.",
          thumbnailUrl: U('1517245386807-bb43f82c33c4'),
        },
        {
          label: 'Episode 6: The Long Game',
          hook: "Building a career you don't need to escape from.",
          thumbnailUrl: U('1519389950473-47ba0277781c'),
        },
      ],
      listenLabel: 'Listen on:',
      platforms: [{ label: 'Apple' }, { label: 'Spotify' }, { label: 'Overcast' }],
    } satisfies PodcastGridContent,
  },
};
