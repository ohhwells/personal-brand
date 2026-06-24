import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import type { ServicesCardsContent } from './ServicesCards.types';
import './ServicesCards.styles.css';

export function ServicesCards({ content }: { content: ServicesCardsContent }) {
  return (
    <section className="section section--surface services-cards">
      <Container>
        <Reveal className="services-cards__head">
          {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
          <h2 className="section-heading">{content.heading}</h2>
          {content.subheading && <p className="lead services-cards__sub">{content.subheading}</p>}
        </Reveal>

        <Stagger className="services-cards__grid" stagger={0.1}>
          {content.items.map((item) => (
            <StaggerItem key={item.title} className="services-cards__cell">
              <Card hover className="services-cards__card">
                <h3 className="services-cards__title">{item.title}</h3>
                <p className="services-cards__audience">{item.audience}</p>
                <p className="services-cards__desc">{item.description}</p>
                <Button href={item.ctaHref} full className="services-cards__btn">
                  {item.ctaLabel}
                </Button>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
