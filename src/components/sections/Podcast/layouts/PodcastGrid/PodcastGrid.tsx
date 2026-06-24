import { Container } from '@/components/layout/Container';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import type { PodcastGridContent } from './PodcastGrid.types';
import './PodcastGrid.styles.css';

export function PodcastGrid({ content }: { content: PodcastGridContent }) {
  return (
    <section className="section podcast-grid">
      <Container>
        <Reveal className="podcast-grid__head">
          <div className="podcast-grid__intro">
            {content.eyebrow && <span className="eyebrow">{content.eyebrow}</span>}
            <h2 className="section-heading">{content.heading}</h2>
            {content.subheading && <p className="lead podcast-grid__sub">{content.subheading}</p>}
          </div>
          {content.viewAllLabel && content.viewAllHref && (
            <ArrowLink href={content.viewAllHref} className="podcast-grid__viewall">
              {content.viewAllLabel}
            </ArrowLink>
          )}
        </Reveal>

        <Stagger className="podcast-grid__list" stagger={0.1}>
          {content.episodes.map((ep, i) => (
            <StaggerItem key={i} className="podcast-grid__cell">
              <article className="podcast-grid__card">
                <MediaFrame
                  label={ep.thumbnailLabel ?? 'Thumbnail'}
                  src={ep.thumbnailUrl}
                  alt=""
                  ratio={16 / 9}
                  sizes="(max-width: 820px) 100vw, 360px"
                  className="podcast-grid__thumb"
                />
                <h3 className="podcast-grid__ep-title">{ep.label}</h3>
                <p className="podcast-grid__ep-hook">{ep.hook}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        {content.platforms && content.platforms.length > 0 && (
          <Reveal className="podcast-grid__platforms">
            {content.listenLabel && <span className="podcast-grid__listen">{content.listenLabel}</span>}
            {content.platforms.map((p) =>
              p.href ? (
                <SmartLink key={p.label} href={p.href} className="podcast-grid__platform">
                  {p.label}
                </SmartLink>
              ) : (
                <span key={p.label} className="podcast-grid__platform">
                  {p.label}
                </span>
              ),
            )}
          </Reveal>
        )}
      </Container>
    </section>
  );
}
