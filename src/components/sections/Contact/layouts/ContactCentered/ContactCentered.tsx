import { Container } from '@/components/layout/Container';
import { SocialIcon } from '@/components/ui/Icons';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/motion/Reveal';
import { ContactForm } from './ContactForm';
import type { ContactCenteredContent } from './ContactCentered.types';
import './ContactCentered.styles.css';

export function ContactCentered({ content }: { content: ContactCenteredContent }) {
  return (
    <>
      <section className="section contact">
        <Container size="narrow">
          <Reveal className="contact__head">
            <h1 className="display contact__heading">{content.heading}</h1>
            <div className="contact__intro">
              {content.introLines.map((line, i) => (
                <p key={i} className="contact__intro-line">
                  {line}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal className="contact__form-wrap" delay={0.1} y={28}>
            <ContactForm
              nameLabel={content.nameLabel}
              namePlaceholder={content.namePlaceholder}
              emailLabel={content.emailLabel}
              emailPlaceholder={content.emailPlaceholder}
              messageLabel={content.messageLabel}
              messagePlaceholder={content.messagePlaceholder}
              submitLabel={content.submitLabel}
            />
          </Reveal>
        </Container>
      </section>

      {content.socials.length > 0 && (
        <section className="section section--surface contact-socials">
          <Container>
            <Reveal className="contact-socials__inner">
              {content.socialsHeading && (
                <h2 className="contact-socials__heading">{content.socialsHeading}</h2>
              )}
              <div className="contact-socials__list">
                {content.socials.map((social) => (
                  <SmartLink
                    key={social.platform}
                    href={social.url}
                    className="contact-socials__item"
                  >
                    <span className="contact-socials__icon">
                      <SocialIcon platform={social.platform} size={22} />
                    </span>
                    <span className="contact-socials__label">{social.label}</span>
                  </SmartLink>
                ))}
              </div>
            </Reveal>
          </Container>
        </section>
      )}
    </>
  );
}
