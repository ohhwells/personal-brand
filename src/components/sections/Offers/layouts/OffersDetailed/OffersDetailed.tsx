import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from '@/components/ui/Icons';
import { Reveal } from '@/components/motion/Reveal';
import type { OffersDetailedContent } from './OffersDetailed.types';
import './OffersDetailed.styles.css';

export function OffersDetailed({ content }: { content: OffersDetailedContent }) {
  return (
    <section className="section offers">
      <Container>
        {content.heading && (
          <Reveal className="offers__head">
            <h2 className="section-heading">{content.heading}</h2>
            {content.subheading && <p className="lead offers__sub">{content.subheading}</p>}
          </Reveal>
        )}

        <div className="offers__list">
          {content.items.map((offer, i) => (
            <Reveal key={i} y={28}>
              <article className="offers__item">
                <div className="offers__body">
                  <h3 className="offers__name">{offer.name}</h3>
                  <p className="offers__audience">{offer.audience}</p>
                  <p className="offers__achieve">{offer.achieveHeading}</p>
                  <ul className="offers__outcomes">
                    {offer.outcomes.map((outcome, j) => (
                      <li key={j} className="offers__outcome">
                        <ArrowRight className="offers__arrow" size={15} />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                  <Button href={offer.ctaHref} className="offers__cta">
                    {offer.ctaLabel}
                  </Button>
                </div>

                {offer.testimonial && (
                  <aside className="offers__quote-box">
                    <blockquote className="offers__quote">{offer.testimonial.quote}</blockquote>
                    <div className="offers__person">
                      <span className="offers__avatar" aria-hidden="true" />
                      <span className="offers__person-meta">
                        <span className="offers__person-name">{offer.testimonial.author}</span>
                        {offer.testimonial.role && (
                          <span className="offers__person-role">{offer.testimonial.role}</span>
                        )}
                      </span>
                    </div>
                  </aside>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
