import type { HeroSplitContent } from '@/components/sections/Hero/layouts/HeroSplit/HeroSplit.types';
import type { AboutSplitContent } from '@/components/sections/About/layouts/AboutSplit/AboutSplit.types';
import type { NewsletterBandContent } from '@/components/sections/Newsletter/layouts/NewsletterBand/NewsletterBand.types';
import type { PodcastGridContent } from '@/components/sections/Podcast/layouts/PodcastGrid/PodcastGrid.types';
import type { ServicesCardsContent } from '@/components/sections/Services/layouts/ServicesCards/ServicesCards.types';
import type { TestimonialsGridContent } from '@/components/sections/Testimonials/layouts/TestimonialsGrid/TestimonialsGrid.types';

const U = (id: string, w = 800, extra = '') =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80${extra}`;

export const homeContent = {
  hero: {
    layout: 'split' as const,
    content: {
      headline: 'Small shifts, real change',
      subheadline:
        "I'm Kris Riley. Every Sunday I share simple, research-backed tools that help you do your best work — without burning out.",
      ctaLabel: 'Join the Newsletter',
      ctaHref: '/newsletter',
      secondaryCtaLabel: 'Start Here',
      secondaryCtaHref: '/about',
      imageUrl: U('1508214751196-bcfd4ca60f91', 1000),
      imageLabel: 'Portrait',
    } satisfies HeroSplitContent,
  },
  about: {
    layout: 'split' as const,
    content: {
      heading: "Hi, I'm Kris",
      body: "I've spent the last 15 years helping founders, athletes, and leaders do the hardest thing in high performance: sustain it. After burning out twice myself, I rebuilt my approach around energy, focus, and recovery — and now I teach it to people who refuse to slow down.",
      imageUrl: U('1529626455594-4ff0802cfb7e', 900),
      imageLabel: 'Portrait',
      imagePosition: 'left',
      ctaLabel: 'More about me',
      ctaHref: '/about',
    } satisfies AboutSplitContent,
  },
  newsletter: {
    layout: 'band' as const,
    content: {
      heading: 'Get one big idea every Sunday',
      subheading: 'Join 40,000+ founders and leaders. No fluff, no spam.',
      placeholder: 'Your email address',
      ctaLabel: 'Sign up',
      footnote: 'Join the community. Unsubscribe at any time.',
    } satisfies NewsletterBandContent,
  },
  podcast: {
    layout: 'grid' as const,
    content: {
      heading: 'The Momentum Lab',
      subheading: 'Conversations with world-class performers on how they think, train, and recover.',
      viewAllLabel: 'See all episodes',
      viewAllHref: '/podcast',
      episodes: [
        {
          label: 'Episode 1: The Burnout Paradox',
          hook: "Why the people most at risk of burning out are the ones who think they're immune.",
          thumbnailUrl: U('1590602847861-f357a9332bbc'),
        },
        {
          label: 'Episode 2: Train Like You Mean It',
          hook: 'An Olympic coach on building focus the same way you build muscle.',
          thumbnailUrl: U('1598550476439-6847785fcea6'),
        },
        {
          label: 'Episode 3: The 4 PM Rule',
          hook: 'A deceptively simple routine that protects your best energy for what matters.',
          thumbnailUrl: U('1531746020798-e6953c6e8e04'),
        },
      ],
      listenLabel: 'Listen on:',
      platforms: [{ label: 'Apple' }, { label: 'Spotify' }, { label: 'Overcast' }],
    } satisfies PodcastGridContent,
  },
  services: {
    layout: 'cards' as const,
    content: {
      heading: 'Work With Me',
      subheading: 'How I help leaders and teams perform at their best.',
      items: [
        {
          title: '1:1 Coaching',
          audience: 'For founders & senior leaders',
          description:
            'A private 12-week container to rebuild your focus, energy, and decision-making under real pressure.',
          ctaLabel: 'Learn More',
          ctaHref: '/work-with-me',
        },
        {
          title: 'Team Performance',
          audience: 'For leadership teams',
          description: 'Hands-on workshops that turn a high-output team into a high-resilience one.',
          ctaLabel: 'Learn More',
          ctaHref: '/work-with-me',
        },
        {
          title: 'Keynotes',
          audience: 'For conferences & offsites',
          description:
            'Warm, practical talks on performance, resilience, and momentum — tailored to your audience.',
          ctaLabel: 'Learn More',
          ctaHref: '/work-with-me',
        },
      ],
    } satisfies ServicesCardsContent,
  },
  testimonials: {
    layout: 'grid' as const,
    content: {
      logos: [{ label: 'Forbes' }, { label: 'Inc.' }, { label: 'TEDx' }, { label: 'Fast Company' }],
      items: [
        {
          quote:
            'Kris helped me ship the biggest launch of my career without running myself into the ground. The energy framework alone was worth it.',
          author: 'Daniel Brooks',
          role: 'Founder & CEO, Northwind',
          photoUrl: U('1472099645785-5658abf4ff4e', 120, '&h=120'),
        },
        {
          quote:
            "I've worked with a lot of coaches. Kris is the first who treated my calendar, my sleep, and my goals as one system.",
          author: 'Priya Nair',
          role: 'VP Product, Lumen',
          photoUrl: U('1494790108377-be9c29b29330', 120, '&h=120'),
        },
      ],
    } satisfies TestimonialsGridContent,
  },
};
