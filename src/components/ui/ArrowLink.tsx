import { cn } from '@/lib/utils';
import { SmartLink } from './SmartLink';
import { ArrowRight } from './Icons';

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}

/** Underlined text link with a trailing arrow that nudges on hover. */
export function ArrowLink({ href, children, light = false, className }: ArrowLinkProps) {
  return (
    <SmartLink href={href} className={cn('link-arrow', light && 'link-arrow--light', className)}>
      {children}
      <ArrowRight className="arrow" size={16} />
    </SmartLink>
  );
}
