import type { OffersSharedContent } from '../../Offers.types';

export interface OfferItem {
  name: string;
  audience: string;
  achieveHeading: string;
  outcomes: string[];
  ctaLabel: string;
  ctaHref: string;
  testimonial?: {
    quote: string;
    author: string;
    role?: string;
  };
}

export interface OffersDetailedContent extends OffersSharedContent {
  items: OfferItem[];
}
