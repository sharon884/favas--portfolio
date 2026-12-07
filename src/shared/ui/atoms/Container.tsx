import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/** Mobile-first responsive container scaling from 16px mobile gutters to 1360px desktop grid. */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-12', className)}>
      {children}
    </div>
  );
}
