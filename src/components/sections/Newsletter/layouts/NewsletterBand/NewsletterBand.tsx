import { Container } from '@/components/layout/Container';
import { NewsletterForm } from '@/components/ui/NewsletterForm';
import { Reveal } from '@/components/motion/Reveal';
import type { NewsletterBandContent } from './NewsletterBand.types';
import './NewsletterBand.styles.css';

export function NewsletterBand({ content }: { content: NewsletterBandContent }) {
  return (
    <section className="section section--warm newsletter-band">
      <Container size="narrow">
        <Reveal className="newsletter-band__inner">
          <h2 className="section-heading section-heading--light newsletter-band__heading">
            {content.heading}
          </h2>
          {content.subheading && <p className="newsletter-band__sub">{content.subheading}</p>}
          <NewsletterForm
            placeholder={content.placeholder}
            ctaLabel={content.ctaLabel}
            variant="inline"
            theme="warm"
            className="newsletter-band__form"
          />
          {content.footnote && <p className="newsletter-band__footnote">{content.footnote}</p>}
        </Reveal>
      </Container>
    </section>
  );
}
