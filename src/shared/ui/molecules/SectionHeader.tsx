import { Typography } from '@/shared/ui/atoms/Typography';
import { cn } from '@/shared/lib/cn';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: 'auto' | 'dark' | 'light';
  className?: string;
}

/** Editorial section header molecule pairing eyebrow token, display title, and summary. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  theme = 'auto',
  className,
}: SectionHeaderProps) {
  const eyebrowClass =
    theme === 'dark'
      ? 'text-muted-gold'
      : theme === 'light'
        ? 'text-light-primary'
        : 'text-light-primary dark:text-muted-gold';

  const titleClass =
    theme === 'dark'
      ? 'text-dark-on-surface'
      : theme === 'light'
        ? 'text-light-on-surface'
        : 'text-light-on-surface dark:text-dark-on-surface';

  const descClass =
    theme === 'dark'
      ? 'text-dark-on-surface-variant'
      : theme === 'light'
        ? 'text-light-on-surface-variant'
        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant';

  return (
    <div className={cn('flex flex-col gap-3 max-w-2xl', className)}>
      <Typography as="span" token="label-md" className={cn('tracking-widest', eyebrowClass)}>
        {eyebrow}
      </Typography>
      <Typography as="h2" token="display-md" className={titleClass}>
        {title}
      </Typography>
      {description && (
        <Typography as="p" token="body-md" className={cn('text-pretty', descClass)}>
          {description}
        </Typography>
      )}
    </div>
  );
}
