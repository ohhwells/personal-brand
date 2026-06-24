import { podcastContent } from '@/content/podcast';
import { HeroLayouts } from '@/components/sections/Hero';
import { PodcastLayouts } from '@/components/sections/Podcast';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Podcast',
  description: 'The Momentum Lab — conversations with world-class performers. New episodes weekly.',
  path: '/podcast',
});

export default function PodcastPage() {
  const Hero = HeroLayouts[podcastContent.hero.layout].component;
  const Episodes = PodcastLayouts[podcastContent.episodes.layout].component;

  return (
    <>
      <Hero content={podcastContent.hero.content} />
      <Episodes content={podcastContent.episodes.content} />
    </>
  );
}
