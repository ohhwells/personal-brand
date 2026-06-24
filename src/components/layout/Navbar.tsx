'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';
import type { NavItem, LogoConfig } from '@/types/content';
import { MobileMenu } from './MobileMenu';

interface NavbarProps {
  items: NavItem[];
  logo: LogoConfig;
  ctaButton?: { label: string; href: string };
}

export function Navbar({ items, logo, ctaButton }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={cn('navbar', scrolled && 'navbar--scrolled')}>
      <div className="navbar__inner">
        <Link href="/" className="navbar__logo" aria-label={logo.text}>
          {logo.text}
        </Link>

        <nav className="navbar__nav">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn('navbar__link', pathname === item.href && 'navbar__link--active')}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="navbar__right">
          {ctaButton && (
            <Link href={ctaButton.href} className="btn btn--accent btn--sm navbar__cta-desktop">
              {ctaButton.label}
            </Link>
          )}
          <button
            className="navbar__hamburger"
            data-open={open}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <MobileMenu items={items} ctaButton={ctaButton} onClose={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
