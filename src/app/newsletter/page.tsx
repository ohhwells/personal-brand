import { newsletterContent } from '@/content/newsletter';
import { NewsletterLayouts } from '@/components/sections/Newsletter';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Newsletter',
  description: 'One practical performance idea every Sunday. Join 40,000+ founders and leaders.',
  path: '/newsletter',
});

export default function NewsletterPage() {
  const Signup = NewsletterLayouts[newsletterContent.signup.layout].component;

  return <Signup content={newsletterContent.signup.content} />;
}
