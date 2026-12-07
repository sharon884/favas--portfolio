import { cn } from '@/shared/lib/cn';

interface StatusDotProps {
  tone?: 'gold' | 'success';
  pulse?: boolean;
  className?: string;
}

/** Minimal 8px status dot indicator used in navigation and availability badges. */
export function StatusDot({ tone = 'gold', pulse = false, className }: StatusDotProps) {
  const bgClass = tone === 'success' ? 'bg-success' : 'bg-muted-gold';

  return (
    <span className={cn('relative inline-flex w-2 h-2 shrink-0', className)} aria-hidden="true">
      {pulse && (
        <span
          className={cn(
            'absolute inline-flex h-full w-full rounded-full opacity-70 animate-ping',
            bgClass
          )}
        />
      )}
      <span className={cn('relative inline-flex rounded-full w-2 h-2', bgClass)} />
    </span>
  );
}
