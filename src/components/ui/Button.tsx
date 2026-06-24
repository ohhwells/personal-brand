import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ArrowRight } from './Icons';

type Variant = 'primary' | 'outline' | 'on-dark' | 'ghost-dark';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: 'md' | 'sm';
  arrow?: boolean;
  full?: boolean;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  arrow = false,
  full = false,
  external = false,
  onClick,
  type = 'button',
  className,
}: ButtonProps) {
  const classes = cn(
    'btn',
    `btn--${variant}`,
    size === 'sm' && 'btn--sm',
    full && 'btn--full',
    className,
  );

  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="arrow" size={16} />}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noreferrer">
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {inner}
    </button>
  );
}
