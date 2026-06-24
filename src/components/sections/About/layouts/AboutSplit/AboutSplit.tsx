import { Container } from '@/components/layout/Container';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';
import type { AboutSplitContent } from './AboutSplit.types';
import './AboutSplit.styles.css';

export function AboutSplit({ content }: { content: AboutSplitContent }) {
  const imageRight = content.imagePosition === 'right';
  const paragraphs = content.body.split('\n\n');

  return (
    <section className="section section--surface about-split">
      <Container>
        <div className={cn('about-split__grid', imageRight && 'about-split__grid--reverse')}>
          <Reveal className="about-split__media">
            <MediaFrame
              label={content.imageLabel ?? 'Portrait'}
              src={content.imageUrl}
              alt=""
              ratio={1}
              sizes="(max-width: 820px) 100vw, 420px"
            />
          </Reveal>

          <Reveal className="about-split__content" delay={0.1}>
            {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
            <h2 className="section-heading about-split__heading">{content.heading}</h2>
            {paragraphs.map((p, i) => (
              <p key={i} className="prose about-split__para">
                {p}
              </p>
            ))}
            {content.ctaLabel && content.ctaHref && (
              <ArrowLink href={content.ctaHref} className="about-split__link">
                {content.ctaLabel}
              </ArrowLink>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
