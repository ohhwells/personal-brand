import { Container } from '@/components/layout/Container';
import { NewsletterForm } from '@/components/ui/NewsletterForm';
import { Check } from '@/components/ui/Icons';
import { Reveal } from '@/components/motion/Reveal';
import type { NewsletterCardContent } from './NewsletterCard.types';
import './NewsletterCard.styles.css';

export function NewsletterCard({ content }: { content: NewsletterCardContent }) {
  return (
    <section className="newsletter-card">
      <Container size="narrow">
        <Reveal className="newsletter-card__head">
          <h1 className="display newsletter-card__title">{content.heading}</h1>
          {content.subheading && <p className="lead newsletter-card__subtitle">{content.subheading}</p>}
        </Reveal>

        <Reveal className="newsletter-card__box" delay={0.1} y={28}>
          <h2 className="newsletter-card__promise-heading">{content.promiseHeading}</h2>
          <ul className="newsletter-card__list">
            {content.promises.map((promise, i) => (
              <li key={i} className="newsletter-card__item">
                <Check className="newsletter-card__check" size={18} />
                <span>{promise}</span>
              </li>
            ))}
          </ul>
          <NewsletterForm
            placeholder={content.placeholder}
            ctaLabel={content.ctaLabel}
            variant="stacked"
            className="newsletter-card__form"
          />
        </Reveal>

        <Reveal className="newsletter-card__proof" delay={0.15}>
          <p className="newsletter-card__proofline">
            <strong className="newsletter-card__stat">{content.socialProofStat}</strong>
            <span className="newsletter-card__quote">{content.socialProofQuote}</span>
          </p>
          {content.footnote && <p className="newsletter-card__footnote">{content.footnote}</p>}
        </Reveal>
      </Container>
    </section>
  );
}
