import type { ContactCenteredContent } from '@/components/sections/Contact/layouts/ContactCentered/ContactCentered.types';

export const contactContent = {
  contact: {
    layout: 'centered' as const,
    content: {
      heading: 'Get in touch',
      introLines: [
        'For speaking, email speaking@krisriley.com.',
        'For press, email press@krisriley.com.',
        'For everything else, use the form below.',
      ],
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Message',
      messagePlaceholder: "What's on your mind?",
      submitLabel: 'Send Message',
      socialsHeading: 'Or find me on',
      socials: [
        { platform: 'instagram', label: 'Instagram', url: 'https://instagram.com/krisriley' },
        { platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/in/krisriley' },
        { platform: 'youtube', label: 'YouTube', url: 'https://youtube.com/@krisriley' },
        { platform: 'twitter', label: 'X/Twitter', url: 'https://twitter.com/krisriley' },
      ],
    } satisfies ContactCenteredContent,
  },
};
