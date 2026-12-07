import type { InputHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  surface?: 'primary' | 'elevated';
}

/** Theme-adaptive form input atom matching white/alabaster and obsidian/charcoal surfaces. */
export function Input({ surface = 'primary', className, ...props }: InputProps) {
  const surfaceClasses =
    surface === 'elevated'
      ? 'bg-white border-light-outline-variant text-light-on-surface placeholder-light-on-surface-variant focus:border-light-primary focus:ring-light-primary dark:bg-charcoal dark:border-dark-outline-variant dark:text-dark-on-surface dark:placeholder-dark-on-surface-variant dark:focus:border-muted-gold dark:focus:ring-muted-gold'
      : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface placeholder-light-on-surface-variant focus:border-light-primary focus:ring-light-primary dark:bg-obsidian dark:border-dark-outline-variant dark:text-dark-on-surface dark:placeholder-dark-on-surface-variant dark:focus:border-muted-gold dark:focus:ring-muted-gold';

  return (
    <input
      className={cn(
        'w-full px-4 py-3 rounded-sm border font-body text-body-md transition-colors duration-state-change focus:outline-none focus:ring-1',
        surfaceClasses,
        className
      )}
      {...props}
    />
  );
}
