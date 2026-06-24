import type { FooterSharedContent } from '../../Footer.types';

export interface FooterMultiColumnContent extends FooterSharedContent {
  newsletter: {
    heading: string;
    subtext: string;
    placeholder: string;
    ctaLabel: string;
  };
  columns: {
    heading: string;
    links: { label: string; href: string }[];
  }[];
  legalLinks: { label: string; href: string }[];
  socials?: { platform: string; url: string }[];
}
