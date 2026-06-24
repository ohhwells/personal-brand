import type { FooterMultiColumnContent } from './FooterMultiColumn.types';

export const FooterMultiColumnDefaults: FooterMultiColumnContent = {
  copyrightText: '© 2024 [YOUR NAME]. All rights reserved.',
  newsletter: {
    heading: "Don't miss the next one",
    subtext: 'Get [SPECIFIC BENEFIT] every Sunday directly in your inbox.',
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
        { label: 'Twitter', href: 'https://twitter.com' },
        { label: 'LinkedIn', href: 'https://linkedin.com' },
        { label: 'Instagram', href: 'https://instagram.com' },
        { label: 'YouTube', href: 'https://youtube.com' },
      ],
    },
  ],
  legalLinks: [
    { label: 'Legal', href: '/legal' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
};
