import { Container } from '@/components/layout/Container';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Reveal } from '@/components/motion/Reveal';
import type { AboutStoryContent } from './AboutStory.types';
import './AboutStory.styles.css';

export function AboutStory({ content }: { content: AboutStoryContent }) {
  const paragraphs = content.body.split('\n\n');

  return (
    <section className="section about-story">
      <Container>
        <div className="about-story__grid">
          <Reveal className="about-story__main">
            {content.heading.trim() && (
              <h2 className="section-heading about-story__heading">{content.heading}</h2>
            )}
            {paragraphs.map((p, i) => (
              <p key={i} className="prose about-story__para">
                {p}
              </p>
            ))}

            <div className="about-story__record">
              <h3 className="about-story__record-heading">{content.trackRecord.heading}</h3>
              <ul className="about-story__record-list">
                {content.trackRecord.items.map((item, i) => (
                  <li key={i} className="about-story__record-item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal className="about-story__aside" delay={0.1}>
            <MediaFrame
              label={content.imageLabel ?? 'Personal photo'}
              src={content.imageUrl}
              alt=""
              ratio={3 / 4}
              sizes="(max-width: 820px) 100vw, 380px"
            />
            <h3 className="about-story__facts-heading">{content.humanFacts.heading}</h3>
            <ul className="about-story__facts-list">
              {content.humanFacts.items.map((item, i) => (
                <li key={i} className="about-story__facts-item">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
