import { workWithMeContent } from '@/content/work-with-me';
import { HeroLayouts } from '@/components/sections/Hero';
import { OffersLayouts } from '@/components/sections/Offers';
import { FAQLayouts } from '@/components/sections/FAQ';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Work With Me',
  description: 'Coaching, team-performance workshops, and keynotes with Kris Riley.',
  path: '/work-with-me',
});

export default function WorkWithMePage() {
  const Hero = HeroLayouts[workWithMeContent.hero.layout].component;
  const Offers = OffersLayouts[workWithMeContent.offers.layout].component;
  const FAQ = FAQLayouts[workWithMeContent.faq.layout].component;

  return (
    <>
      <Hero content={workWithMeContent.hero.content} />
      <Offers content={workWithMeContent.offers.content} />
      <FAQ content={workWithMeContent.faq.content} />
    </>
  );
}
