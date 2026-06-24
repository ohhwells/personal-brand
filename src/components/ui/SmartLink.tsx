import Link from 'next/link';

interface SmartLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * Renders an external (http/https) link as a new-tab anchor, and an internal
 * link via next/link. Lets content drive both nav and social links uniformly.
 */
export function SmartLink({ href, children, className, onClick }: SmartLinkProps) {
  const external = /^https?:\/\//.test(href) || href.startsWith('mailto:');

  if (external) {
    return (
      <a
        href={href}
        className={className}
        target={href.startsWith('mailto:') ? undefined : '_blank'}
        rel="noreferrer"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
