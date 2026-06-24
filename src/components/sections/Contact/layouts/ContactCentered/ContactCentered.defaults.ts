import type { ContactCenteredContent } from './ContactCentered.types';

export const ContactCenteredDefaults: ContactCenteredContent = {
  heading: 'Get in touch',
  introLines: [
    'For speaking, email [SPEAKING EMAIL].',
    'For press, email [PRESS EMAIL].',
    'For everything else, use the form below.',
  ],
  nameLabel: 'Name',
  namePlaceholder: '[Enter your full name]',
  emailLabel: 'Email',
  emailPlaceholder: '[Enter your email address]',
  messageLabel: 'Message',
  messagePlaceholder: '[Type your message here...]',
  submitLabel: 'Send Message',
  socialsHeading: 'Or find me on',
  socials: [
    { platform: 'instagram', label: 'Instagram', url: 'https://instagram.com' },
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com' },
    { platform: 'youtube', label: 'YouTube', url: 'https://youtube.com' },
    { platform: 'twitter', label: 'X/Twitter', url: 'https://twitter.com' },
  ],
};
