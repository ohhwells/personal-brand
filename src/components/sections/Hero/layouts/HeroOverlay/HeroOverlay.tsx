import Image from 'next/image';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Stagger, StaggerItem } from '@/components/motion/Reveal';
import type { HeroOverlayContent } from './HeroOverlay.types';
import './HeroOverlay.styles.css';

export function HeroOverlay({ content }: { content: HeroOverlayContent }) {
  return (
    <section className="hero-overlay">
      <div className="hero-overlay__bg">
        <Image src={content.imageUrl} alt="" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
        <div className="hero-overlay__scrim" />
      </div>

      <Container>
        <Stagger className="hero-overlay__content" stagger={0.1} delayChildren={0.05}>
          {content.eyebrow && (
            <StaggerItem>
              <span className="eyebrow">{content.eyebrow}</span>
            </StaggerItem>
          )}
          <StaggerItem>
            <h1 className="display hero-overlay__headline">{content.headline}</h1>
          </StaggerItem>
          <StaggerItem>
            <p className="hero-overlay__sub">{content.subheadline}</p>
          </StaggerItem>
          <StaggerItem>
            <div className="hero-overlay__actions">
              <Button href={content.ctaHref} arrow>
                {content.ctaLabel}
              </Button>
              {content.secondaryCtaLabel && content.secondaryCtaHref && (
                <Button href={content.secondaryCtaHref} variant="ghost-dark">
                  {content.secondaryCtaLabel}
                </Button>
              )}
            </div>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}
