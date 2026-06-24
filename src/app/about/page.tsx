import { aboutContent } from '@/content/about';
import { HeroLayouts } from '@/components/sections/Hero';
import { AboutLayouts } from '@/components/sections/About';
import { NewsletterLayouts } from '@/components/sections/Newsletter';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'About',
  description: "From national-level runner to performance coach — Kris Riley's story.",
  path: '/about',
});

export default function AboutPage() {
  const Hero = HeroLayouts[aboutContent.hero.layout].component;
  const Story = AboutLayouts[aboutContent.story.layout].component;
  const Newsletter = NewsletterLayouts[aboutContent.newsletter.layout].component;

  return (
    <>
      <Hero content={aboutContent.hero.content} />
      <Story content={aboutContent.story.content} />
      <Newsletter content={aboutContent.newsletter.content} />
    </>
  );
}
