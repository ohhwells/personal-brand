import type { HeroMinimalContent } from '@/components/sections/Hero/layouts/HeroMinimal/HeroMinimal.types';
import type { OffersDetailedContent } from '@/components/sections/Offers/layouts/OffersDetailed/OffersDetailed.types';
import type { FAQAccordionContent } from '@/components/sections/FAQ/layouts/FAQAccordion/FAQAccordion.types';

export const workWithMeContent = {
  hero: {
    layout: 'minimal' as const,
    content: {
      eyebrow: 'Work With Me',
      headline: 'Performance partnerships',
      subheadline: 'Tailored work to help you perform at your best — and keep performing.',
    } satisfies HeroMinimalContent,
  },
  offers: {
    layout: 'detailed' as const,
    content: {
      items: [
        {
          name: 'The Breakthrough Intensive',
          audience: 'For founders & senior leaders • Not for quick-fix hacks',
          achieveHeading: "What we'll achieve:",
          outcomes: [
            'A clear, personal definition of what "peak" means for you',
            'An energy system that survives your busiest weeks',
            'Sharper decisions under pressure, with less second-guessing',
            "A 90-day plan you'll actually follow",
          ],
          ctaLabel: 'Apply to Work Together',
          ctaHref: '/contact',
          testimonial: {
            quote:
              'Six weeks in, my team noticed before I did. I was calmer, faster, and finally sleeping.',
            author: 'Daniel Brooks',
            role: 'Founder & CEO, Northwind',
          },
        },
        {
          name: 'Peak Team',
          audience: 'For leadership teams of 5–25 • Not for one-off pep talks',
          achieveHeading: "What we'll achieve:",
          outcomes: [
            'A shared language for stress, energy, and recovery',
            'Fewer fire-drills and more deep work',
            'A resilience playbook your team actually owns',
            'Measurable change within 90 days',
          ],
          ctaLabel: 'Apply to Work Together',
          ctaHref: '/contact',
          testimonial: {
            quote: 'The most useful offsite we have ever run. Practical, not preachy.',
            author: 'Priya Nair',
            role: 'VP Product, Lumen',
          },
        },
      ],
    } satisfies OffersDetailedContent,
  },
  faq: {
    layout: 'accordion' as const,
    content: {
      heading: 'Frequently Asked Questions',
      items: [
        {
          question: 'How is coaching structured?',
          answer:
            'Most engagements run 12 weeks: a deep-dive intake, weekly 1:1 sessions, and async support between calls. We start with your real calendar and real goals — not a generic curriculum.',
        },
        {
          question: 'Who do you work with?',
          answer:
            "Founders, senior operators, and high performers who are doing well but want to do it sustainably. If you're in active crisis, I'll gladly refer you to a licensed therapist instead.",
        },
        {
          question: 'Do you work remotely?',
          answer:
            'Yes — most clients are fully remote across time zones. In-person intensives and team workshops are available on request.',
        },
        {
          question: 'How do I get started?',
          answer:
            "Apply through the contact form. If it looks like a fit, we'll book a short call to map your goals before you commit to anything.",
        },
      ],
    } satisfies FAQAccordionContent,
  },
};
