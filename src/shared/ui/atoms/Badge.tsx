import type { ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'gold' | 'dark' | 'light' | 'outline';
  className?: string;
}

/** Compact label badge using label-sm editorial typography. */
export function Badge({ children, variant = 'dark', className }: BadgeProps) {
  const variantClasses = {
    gold: 'bg-muted-gold text-obsidian border border-muted-gold',
    dark: 'bg-charcoal text-dark-on-surface-variant border border-dark-outline-variant',
    light:
      'bg-light-surface-container-low text-light-primary border border-light-outline-variant',
    outline: 'bg-transparent text-muted-gold border border-muted-gold/40',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm font-label text-label-sm uppercase tracking-wider',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
