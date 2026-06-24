import { Container } from '@/components/layout/Container';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import type { HeroMinimalContent } from './HeroMinimal.types';
import './HeroMinimal.styles.css';

export function HeroMinimal({ content }: { content: HeroMinimalContent }) {
  return (
    <section className="hero-minimal">
      <Container>
        <Stagger className="hero-minimal__inner" stagger={0.1} delayChildren={0.05}>
          {content.eyebrow && (
            <StaggerItem>
              <span className="eyebrow">{content.eyebrow}</span>
            </StaggerItem>
          )}
          <StaggerItem>
            <h1 className="display hero-minimal__headline">{content.headline}</h1>
          </StaggerItem>
          <StaggerItem>
            <p className="lead hero-minimal__sub">{content.subheadline}</p>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
