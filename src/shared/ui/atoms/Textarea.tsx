import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/shared/lib/cn';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  surface?: 'primary' | 'elevated';
}

/** Theme-adaptive multi-line textarea atom matching the portfolio input system. */
export function Textarea({ surface = 'primary', className, ...props }: TextareaProps) {
  const surfaceClasses =
    surface === 'elevated'
      ? 'bg-white border-light-outline-variant text-light-on-surface placeholder-light-on-surface-variant focus:border-light-primary focus:ring-light-primary dark:bg-charcoal dark:border-dark-outline-variant dark:text-dark-on-surface dark:placeholder-dark-on-surface-variant dark:focus:border-muted-gold dark:focus:ring-muted-gold'
      : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface placeholder-light-on-surface-variant focus:border-light-primary focus:ring-light-primary dark:bg-obsidian dark:border-dark-outline-variant dark:text-dark-on-surface dark:placeholder-dark-on-surface-variant dark:focus:border-muted-gold dark:focus:ring-muted-gold';

  return (
    <textarea
      className={cn(
        'w-full px-4 py-3 rounded-sm border font-body text-body-md transition-colors duration-state-change focus:outline-none focus:ring-1 resize-y',
        surfaceClasses,
        className
      )}
      {...props}
    />
  );
}
