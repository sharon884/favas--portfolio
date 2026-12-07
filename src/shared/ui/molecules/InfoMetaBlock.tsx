import { Typography } from '@/shared/ui/atoms/Typography';
import { cn } from '@/shared/lib/cn';

interface InfoMetaBlockProps {
  label: string;
  value: string;
  description?: string;
  theme?: 'auto' | 'dark' | 'light';
  bordered?: boolean;
  className?: string;
}

/** Label-value metadata block molecule adapting cleanly to light and dark surfaces. */
export function InfoMetaBlock({
  label,
  value,
  description,
  theme = 'auto',
  bordered = false,
  className,
}: InfoMetaBlockProps) {
  const borderClass =
    theme === 'dark'
      ? 'border-l border-dark-outline-variant pl-6'
      : theme === 'light'
        ? 'border-l border-light-outline-variant pl-6'
        : 'border-l border-light-outline-variant dark:border-dark-outline-variant pl-6';

  const mutedClass =
    theme === 'dark'
      ? 'text-dark-on-surface-variant'
      : theme === 'light'
        ? 'text-light-on-surface-variant'
        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant';

  const valueClass =
    theme === 'dark'
      ? 'text-dark-on-surface'
      : theme === 'light'
        ? 'text-light-on-surface'
        : 'text-light-on-surface dark:text-dark-on-surface';

  return (
    <div className={cn('flex flex-col gap-1', bordered && borderClass, className)}>
      <Typography as="span" token="label-sm" className={mutedClass}>
        {label}
      </Typography>
      <Typography as="span" token="title-md" className={valueClass}>
        {value}
      </Typography>
      {description && (
        <Typography as="span" token="body-sm" className={mutedClass}>
          {description}
        </Typography>
      )}
    </div>
  );
}
