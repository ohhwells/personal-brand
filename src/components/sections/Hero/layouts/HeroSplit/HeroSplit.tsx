import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import type { HeroSplitContent } from './HeroSplit.types';
import './HeroSplit.styles.css';

export function HeroSplit({ content }: { content: HeroSplitContent }) {
  return (
    <section className="hero-split">
      <Container>
        <div className="hero-split__grid">
          <Stagger className="hero-split__content" stagger={0.1} delayChildren={0.05}>
            <StaggerItem>
              <h1 className="display hero-split__headline">{content.headline}</h1>
            </StaggerItem>
            <StaggerItem>
              <p className="lead hero-split__sub">{content.subheadline}</p>
            </StaggerItem>
            <StaggerItem>
              <div className="hero-split__actions">
                <Button href={content.ctaHref}>{content.ctaLabel}</Button>
                {content.secondaryCtaLabel && content.secondaryCtaHref && (
                  <ArrowLink href={content.secondaryCtaHref}>{content.secondaryCtaLabel}</ArrowLink>
                )}
              </div>
            </StaggerItem>
          </Stagger>

          <Reveal className="hero-split__media" delay={0.15} y={32}>
            <MediaFrame
              label={content.imageLabel ?? 'Portrait'}
              src={content.imageUrl}
              alt=""
              ratio={4 / 5}
              sizes="(max-width: 860px) 100vw, 460px"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
