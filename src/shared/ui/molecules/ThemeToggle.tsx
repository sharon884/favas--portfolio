import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/shared/hooks/useTheme';
import { cn } from '@/shared/lib/cn';

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

/** Light/Dark theme switch button with smooth icon morphing. */
export function ThemeToggle({ showLabel = false, className }: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light (white) theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-sm border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold',
        showLabel ? 'px-3 py-2' : 'w-9 h-9 sm:w-10 sm:h-10',
        'bg-light-surface-container-low border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary',
        'dark:bg-charcoal dark:border-dark-outline-variant dark:text-dark-on-surface dark:hover:border-muted-gold dark:hover:text-muted-gold',
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center justify-center"
          >
            <Sun className="w-4 h-4 text-muted-gold" aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ opacity: 0, rotate: 45, scale: 0.75 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: -45, scale: 0.75 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center justify-center"
          >
            <Moon className="w-4 h-4 text-light-primary" aria-hidden="true" />
          </motion.span>
        )}
      </AnimatePresence>

      {showLabel && (
        <span className="font-label text-label-sm uppercase tracking-wider">
          {isDark ? 'Light' : 'Dark'}
        </span>
      )}
    </button>
  );
}
