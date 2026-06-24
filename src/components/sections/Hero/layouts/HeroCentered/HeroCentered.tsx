import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import type { HeroCenteredContent } from './HeroCentered.types';
import './HeroCentered.styles.css';

export function HeroCentered({ content }: { content: HeroCenteredContent }) {
  return (
    <section className="hero-centered">
      <Container size="narrow">
        <Stagger className="hero-centered__inner" stagger={0.1} delayChildren={0.05}>
          {content.eyebrow && (
            <StaggerItem>
              <span className="eyebrow">{content.eyebrow}</span>
            </StaggerItem>
          )}
          <StaggerItem>
            <h1 className="display hero-centered__headline">{content.headline}</h1>
          </StaggerItem>
          <StaggerItem>
            <p className="lead hero-centered__sub">{content.subheadline}</p>
          </StaggerItem>
          {content.ctaLabel && content.ctaHref && (
            <StaggerItem>
              <div className="hero-centered__actions">
                <Button href={content.ctaHref} arrow>
                  {content.ctaLabel}
                </Button>
              </div>
            </StaggerItem>
          )}
        </Stagger>
      </Container>
    </section>
  );
}
