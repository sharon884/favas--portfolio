import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/shared/ui/atoms/Button';
import { Typography } from '@/shared/ui/atoms/Typography';
import { useKeyboardShortcut } from '@/shared/hooks/useKeyboardShortcut';
import { useSmoothScroll } from '@/shared/hooks/useSmoothScroll';
import { cn } from '@/shared/lib/cn';

interface ModalDialogProps {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  theme?: 'auto' | 'dark' | 'light';
  maxWidth?: 'sm' | 'lg' | '5xl';
  closeLabel?: string;
  children: ReactNode;
}

/** Accessible animated modal dialog molecule adapting to light (white) and dark themes. */
export function ModalDialog({
  open,
  onClose,
  eyebrow,
  title,
  theme = 'auto',
  maxWidth = '5xl',
  closeLabel = 'Close dialog',
  children,
}: ModalDialogProps) {
  const { lenis } = useSmoothScroll();

  useKeyboardShortcut(open, {
    Escape: (e) => {
      e.preventDefault();
      onClose();
    },
  });

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [open, lenis]);

  const widthClasses = {
    sm: 'max-w-sm',
    lg: 'max-w-3xl',
    '5xl': 'max-w-5xl',
  };

  const containerThemeClasses =
    theme === 'dark'
      ? 'bg-obsidian text-dark-on-surface border-dark-outline-variant'
      : theme === 'light'
        ? 'bg-white text-light-on-surface border-light-outline-variant'
        : 'bg-white text-light-on-surface border-light-outline-variant dark:bg-obsidian dark:text-dark-on-surface dark:border-dark-outline-variant';

  const headerBorderClass =
    theme === 'dark'
      ? 'border-dark-outline-variant'
      : theme === 'light'
        ? 'border-light-outline-variant'
        : 'border-light-outline-variant dark:border-dark-outline-variant';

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

  const closeVariant =
    theme === 'dark' ? 'icon-dark' : theme === 'light' ? 'icon-light' : 'icon';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-obsidian/70 dark:bg-obsidian/92 backdrop-blur-sm overflow-y-auto"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={cn(
              'w-full rounded-sm border shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col',
              widthClasses[maxWidth],
              containerThemeClasses
            )}
          >
            <header
              className={cn(
                'flex items-center justify-between gap-4 px-6 py-4 border-b shrink-0',
                headerBorderClass
              )}
            >
              <div className="min-w-0">
                {eyebrow && (
                  <Typography as="span" token="label-sm" className={cn('block mb-0.5', eyebrowClass)}>
                    {eyebrow}
                  </Typography>
                )}
                <Typography as="h3" token="headline-sm" className={cn('truncate', titleClass)}>
                  {title}
                </Typography>
              </div>
              <Button
                variant={closeVariant}
                size="icon"
                aria-label={closeLabel}
                onClick={onClose}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </Button>
            </header>

            <div className="overflow-y-auto flex-1">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
