import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { Button } from '@/shared/ui/atoms/Button';
import { Typography } from '@/shared/ui/atoms/Typography';
import { StatusDot } from '@/shared/ui/atoms/StatusDot';
import { ThemeToggle } from '@/shared/ui/molecules/ThemeToggle';
import { useKeyboardShortcut } from '@/shared/hooks/useKeyboardShortcut';
import { useSmoothScroll } from '@/shared/hooks/useSmoothScroll';
import { cn } from '@/shared/lib/cn';

export interface NavItem {
  to: string;
  label: string;
  mobileLabel?: string;
}

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

/** Theme-adaptive animated mobile drawer organism. */
export function MobileDrawer({ open, onClose, navItems }: MobileDrawerProps) {
  const { lenis } = useSmoothScroll();

  useKeyboardShortcut(open, {
    Escape: () => onClose(),
  });

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-obsidian/60 dark:bg-obsidian/85 backdrop-blur-sm flex justify-end"
          data-lenis-prevent
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm h-full bg-white text-light-on-surface border-l border-light-outline-variant dark:bg-obsidian dark:text-dark-on-surface dark:border-dark-outline-variant p-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <header className="flex items-center justify-between pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant mb-6">
                <div className="flex items-center gap-2.5">
                  <StatusDot tone="gold" />
                  <Typography
                    as="span"
                    token="headline-sm"
                    className="text-light-on-surface dark:text-dark-on-surface"
                  >
                    {CREATOR_PROFILE.brandName}
                  </Typography>
                </div>
                <Button
                  variant="icon"
                  size="icon"
                  aria-label="Close navigation"
                  onClick={onClose}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </Button>
              </header>

              <nav aria-label="Mobile Navigation Links" className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'py-1.5 font-headline text-headline-sm transition-colors duration-state-change',
                        isActive
                          ? 'text-light-primary dark:text-muted-gold'
                          : 'text-light-on-surface hover:text-light-primary dark:text-dark-on-surface dark:hover:text-muted-gold'
                      )
                    }
                  >
                    {item.mobileLabel ?? item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <StatusDot tone="success" pulse />
                  <Typography
                    as="span"
                    token="label-sm"
                    className="text-light-on-surface-variant dark:text-dark-on-surface-variant truncate"
                  >
                    {CREATOR_PROFILE.availabilityLabel}
                  </Typography>
                </div>
                <ThemeToggle showLabel />
              </div>
              <Button to="/contact" variant="primary" size="md" onClick={onClose} className="w-full">
                Hire Me / Contact
              </Button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
