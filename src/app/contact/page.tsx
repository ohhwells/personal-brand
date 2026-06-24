import { contactContent } from '@/content/contact';
import { ContactLayouts } from '@/components/sections/Contact';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact',
  description: 'Get in touch — for speaking, press, or anything else.',
  path: '/contact',
});

export default function ContactPage() {
  const Contact = ContactLayouts[contactContent.contact.layout].component;

  return <Contact content={contactContent.contact.content} />;
}
