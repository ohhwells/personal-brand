import Link from 'next/link';
import { Container } from '@/components/layout/Container';
import { NewsletterForm } from '@/components/ui/NewsletterForm';
import { SmartLink } from '@/components/ui/SmartLink';
import type { FooterMultiColumnContent } from './FooterMultiColumn.types';
import './FooterMultiColumn.styles.css';

interface FooterMultiColumnProps {
  content: FooterMultiColumnContent;
  logoText?: string;
}

export function FooterMultiColumn({ content }: FooterMultiColumnProps) {
  const { newsletter, columns, legalLinks, copyrightText } = content;

  return (
    <footer className="footer">
      <Container>
        <div className="footer__top">
          <div className="footer__newsletter">
            <h2 className="footer__heading">{newsletter.heading}</h2>
            <p className="footer__subtext">{newsletter.subtext}</p>
            <NewsletterForm
              placeholder={newsletter.placeholder}
              ctaLabel={newsletter.ctaLabel}
              variant="inline"
              theme="dark"
            />
          </div>

          <div className="footer__cols">
            {columns.map((col) => (
              <div key={col.heading} className="footer__col">
                <h3 className="footer__col-heading">{col.heading}</h3>
                <ul className="footer__col-list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <SmartLink href={link.href} className="footer__col-link">
                        {link.label}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">{copyrightText}</p>
          {legalLinks.length > 0 && (
            <nav className="footer__legal" aria-label="Legal">
              {legalLinks.map((link, i) => (
                <span key={link.label} className="footer__legal-item">
                  <Link href={link.href} className="footer__legal-link">
                    {link.label}
                  </Link>
                  {i < legalLinks.length - 1 && <span className="footer__legal-sep">•</span>}
                </span>
              ))}
            </nav>
          )}
        </div>
      </Container>
    </footer>
  );
}
