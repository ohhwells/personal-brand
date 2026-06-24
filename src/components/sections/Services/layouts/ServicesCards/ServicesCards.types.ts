import type { ServicesSharedContent } from '../../Services.types';

export interface ServiceCardItem {
  title: string;
  audience: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ServicesCardsContent extends ServicesSharedContent {
  items: ServiceCardItem[];
}
