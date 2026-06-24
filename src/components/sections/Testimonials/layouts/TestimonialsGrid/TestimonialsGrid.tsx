import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import type { TestimonialsGridContent } from './TestimonialsGrid.types';
import './TestimonialsGrid.styles.css';

export function TestimonialsGrid({ content }: { content: TestimonialsGridContent }) {
  return (
    <section className="section testimonials-grid">
      <Container>
        {content.heading && (
          <Reveal className="testimonials-grid__head">
            <h2 className="section-heading">{content.heading}</h2>
            {content.subheading && <p className="lead testimonials-grid__sub">{content.subheading}</p>}
          </Reveal>
        )}

        {content.logos && content.logos.length > 0 && (
          <Stagger className="testimonials-grid__logos" stagger={0.06}>
            {content.logos.map((logo, i) => (
              <StaggerItem key={i} className="testimonials-grid__logo">
                <span>{logo.label}</span>
              </StaggerItem>
            ))}
          </Stagger>
        )}

        <Stagger className="testimonials-grid__list" stagger={0.1}>
          {content.items.map((t, i) => (
            <StaggerItem key={i} className="testimonials-grid__cell">
              <figure className="testimonials-grid__card">
                <blockquote className="testimonials-grid__quote">{t.quote}</blockquote>
                <figcaption className="testimonials-grid__author">
                  {t.photoUrl && (
                    <Image
                      className="testimonials-grid__avatar"
                      src={t.photoUrl}
                      alt={t.author}
                      width={52}
                      height={52}
                    />
                  )}
                  <span className="testimonials-grid__meta">
                    <span className="testimonials-grid__name">{t.author}</span>
                    {t.role && <span className="testimonials-grid__role">{t.role}</span>}
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
