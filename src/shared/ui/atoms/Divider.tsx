import { cn } from '@/shared/lib/cn';

interface DividerProps {
  theme?: 'dark' | 'light';
  className?: string;
}

/** Hairline editorial rule matching dark/light surface contrast tokens. */
export function Divider({ theme = 'dark', className }: DividerProps) {
  return (
    <hr
      className={cn(
        'border-0 border-t',
        theme === 'dark' ? 'border-dark-outline-variant' : 'border-light-outline-variant',
        className
      )}
    />
  );
}
