import Link from 'next/link';
import type { NavItem } from '@/types/content';

interface MobileMenuProps {
  items: NavItem[];
  ctaButton?: { label: string; href: string };
  onClose: () => void;
}

export function MobileMenu({ items, ctaButton, onClose }: MobileMenuProps) {
  return (
    <div className="mobile-menu">
      <nav className="mobile-menu__nav">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="mobile-menu__link" onClick={onClose}>
            {item.label}
          </Link>
        ))}
      </nav>
      {ctaButton && (
        <Link
          href={ctaButton.href}
          className="btn btn--primary btn--full mobile-menu__cta"
          onClick={onClose}
        >
          {ctaButton.label}
        </Link>
      )}
    </div>
  );
}
