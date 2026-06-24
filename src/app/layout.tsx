import { BrandProvider } from '@/components/layout/BrandProvider';
import { Navbar } from '@/components/layout/Navbar';
import { FooterLayouts } from '@/components/layout/Footer';
import { globalContent } from '@/content/global';
import { fontClasses } from '@/lib/fonts';
import { buildMetadata } from '@/lib/seo';
import '@/styles/globals.css';

export const metadata = buildMetadata({
  title: 'Home',
  description:
    'Peak-performance coaching, a weekly newsletter, and The Momentum Lab podcast with Kris Riley.',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const Footer = FooterLayouts[globalContent.footer.layout].component;

  return (
    <html lang="en" className={fontClasses}>
      <body>
        <BrandProvider>
          <Navbar
            items={globalContent.navItems}
            logo={globalContent.logo}
            ctaButton={globalContent.ctaButton}
          />
          <main>{children}</main>
          <Footer content={globalContent.footer.content} logoText={globalContent.logo.text} />
        </BrandProvider>
      </body>
    </html>
  );
}
