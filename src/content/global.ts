import type { FooterMultiColumnContent } from '@/components/layout/Footer/layouts/FooterMultiColumn/FooterMultiColumn.types';
import type { GlobalContent } from '@/types/content';

export const globalContent: GlobalContent = {
  siteName: 'Kris Riley',
  logo: {
    text: 'Kris Riley',
  },
  navItems: [
    { label: 'About', href: '/about' },
    { label: 'Podcast', href: '/podcast' },
    { label: 'Work With Me', href: '/work-with-me' },
    { label: 'Newsletter', href: '/newsletter' },
    { label: 'Contact', href: '/contact' },
  ],
  ctaButton: {
    label: 'Subscribe',
    href: '/newsletter',
  },
  footer: {
    layout: 'multi-column' as const,
    content: {
      copyrightText: '© 2024 Kris Riley. All rights reserved.',
      newsletter: {
        heading: "Don't miss the next one",
        subtext: 'One practical idea to help you perform at your best — every Sunday, in your inbox.',
        placeholder: 'Email address',
        ctaLabel: 'Subscribe',
      },
      columns: [
        {
          heading: 'Navigation',
          links: [
            { label: 'About', href: '/about' },
            { label: 'Podcast', href: '/podcast' },
            { label: 'Work', href: '/work-with-me' },
            { label: 'Contact', href: '/contact' },
          ],
        },
        {
          heading: 'Social',
          links: [
            { label: 'Twitter', href: 'https://twitter.com/krisriley' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/krisriley' },
            { label: 'Instagram', href: 'https://instagram.com/krisriley' },
            { label: 'YouTube', href: 'https://youtube.com/@krisriley' },
          ],
        },
      ],
      legalLinks: [
        { label: 'Legal', href: '/legal' },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
      ],
    } satisfies FooterMultiColumnContent,
  },
  socials: [
    { platform: 'twitter', url: 'https://twitter.com/krisriley' },
    { platform: 'linkedin', url: 'https://linkedin.com/in/krisriley' },
    { platform: 'instagram', url: 'https://instagram.com/krisriley' },
    { platform: 'youtube', url: 'https://youtube.com/@krisriley' },
  ],
};
