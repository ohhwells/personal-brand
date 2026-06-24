import type { ContactSharedContent } from '../../Contact.types';

export interface ContactCenteredContent extends ContactSharedContent {
  introLines: string[];
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  socialsHeading?: string;
  socials: { platform: string; label: string; url: string }[];
}
