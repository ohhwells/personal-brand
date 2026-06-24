import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/motion/Reveal';
import { cn } from '@/lib/utils';
import type { CTACenteredContent } from './CTACentered.types';
import './CTACentered.styles.css';

export function CTACentered({ content }: { content: CTACenteredContent }) {
  const variant = content.variant ?? 'dark';

  return (
    <section className={cn('section cta-centered', variant === 'dark' && 'section--dark', variant === 'warm' && 'section--warm')}>
      <Container size="narrow">
        <Reveal className="cta-centered__inner">
          <h2 className={cn('section-heading cta-centered__headline', variant !== 'light' && 'section-heading--light')}>
            {content.headline}
          </h2>
          {content.subheadline && (
            <p className={cn('cta-centered__sub', variant !== 'light' && 'is-dark')}>{content.subheadline}</p>
          )}
          <div className="cta-centered__actions">
            <Button href={content.ctaHref} variant={variant !== 'light' ? 'on-dark' : 'primary'} arrow>
              {content.ctaLabel}
            </Button>
            {content.secondaryCtaLabel && content.secondaryCtaHref && (
              <Button href={content.secondaryCtaHref} variant={variant !== 'light' ? 'ghost-dark' : 'outline'}>
                {content.secondaryCtaLabel}
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
