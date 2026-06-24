import { homeContent } from '@/content/home';
import { HeroLayouts } from '@/components/sections/Hero';
import { AboutLayouts } from '@/components/sections/About';
import { NewsletterLayouts } from '@/components/sections/Newsletter';
import { PodcastLayouts } from '@/components/sections/Podcast';
import { ServicesLayouts } from '@/components/sections/Services';
import { TestimonialsLayouts } from '@/components/sections/Testimonials';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Home',
  description:
    'Peak-performance coach Kris Riley helps founders and leaders perform at their best — newsletter, podcast, coaching, and keynotes.',
  path: '',
});

export default function HomePage() {
  const Hero = HeroLayouts[homeContent.hero.layout].component;
  const About = AboutLayouts[homeContent.about.layout].component;
  const Newsletter = NewsletterLayouts[homeContent.newsletter.layout].component;
  const Podcast = PodcastLayouts[homeContent.podcast.layout].component;
  const Services = ServicesLayouts[homeContent.services.layout].component;
  const Testimonials = TestimonialsLayouts[homeContent.testimonials.layout].component;

  return (
    <>
      <Hero content={homeContent.hero.content} />
      <About content={homeContent.about.content} />
      <Podcast content={homeContent.podcast.content} />
      <Services content={homeContent.services.content} />
      <Testimonials content={homeContent.testimonials.content} />
      <Newsletter content={homeContent.newsletter.content} />
    </>
  );
}
