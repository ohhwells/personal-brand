/** Shared fields across all FAQ layouts — see layout-archetypes.md */
export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQSharedContent {
  heading: string;
  subheading?: string;
  items: FAQItem[];
}
