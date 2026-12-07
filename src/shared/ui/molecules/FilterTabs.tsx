import { motion } from 'framer-motion';
import { cn } from '@/shared/lib/cn';

export interface FilterTabOption<T extends string> {
  value: T;
  label: string;
}

interface FilterTabsProps<T extends string> {
  options: FilterTabOption<T>[];
  activeValue: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  layoutGroupId: string;
  size?: 'sm' | 'md';
  inactiveSurface?: 'transparent' | 'elevated';
  className?: string;
}

/** Mobile-first horizontal swipeable tab bar upgrading cleanly to wrapped rows on larger screens. */
export function FilterTabs<T extends string>({
  options,
  activeValue,
  onChange,
  ariaLabel,
  layoutGroupId,
  size = 'md',
  inactiveSurface = 'transparent',
  className,
}: FilterTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap items-center gap-2',
        className
      )}
    >
      {options.map((option) => {
        const isActive = option.value === activeValue;
        return (
          <button
            key={option.value}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative rounded-sm font-label uppercase tracking-wider transition-colors duration-state-change shrink-0 min-h-[40px] inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold',
              size === 'sm' ? 'px-3.5 py-2 text-label-sm' : 'px-4 py-2 text-label-md',
              isActive
                ? 'text-white dark:text-obsidian'
                : inactiveSurface === 'elevated'
                  ? 'bg-white border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface hover:border-light-primary dark:bg-charcoal dark:border-dark-outline-variant dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface dark:hover:border-muted-gold/60'
                  : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface dark:hover:bg-charcoal'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutGroupId}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-sm bg-obsidian dark:bg-muted-gold -z-0"
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
