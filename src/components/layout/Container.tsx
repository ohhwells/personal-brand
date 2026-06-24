import { cn } from '@/lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'narrow';
}

export function Container({ children, className, size = 'default' }: ContainerProps) {
  return (
    <div className={cn('container', size === 'narrow' && 'container--narrow', className)}>
      {children}
    </div>
  );
}
