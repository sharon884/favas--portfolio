import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { cn } from '@/shared/lib/cn';

interface PageHeroBannerProps {
  eyebrow: string;
  title: string;
  description?: string;
  backTo?: string;
  backLabel?: string;
  surface?: 'white' | 'alabaster';
  rightSlot?: ReactNode;
}

/** Theme-adaptive editorial subpage hero banner with breadcrumb back link and display title. */
export function PageHeroBanner({
  eyebrow,
  title,
  description,
  backTo = '/',
  backLabel = 'Back to Portfolio',
  surface = 'white',
  rightSlot,
}: PageHeroBannerProps) {
  return (
    <section
      className={cn(
        'py-8 sm:py-14 lg:py-20 border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change',
        surface === 'alabaster'
          ? 'bg-warm-alabaster text-light-on-surface dark:bg-obsidian dark:text-dark-on-surface'
          : 'bg-white text-light-on-surface dark:bg-obsidian dark:text-dark-on-surface'
      )}
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-6"
        >
          <Link
            to={backTo}
            className="inline-flex items-center gap-2 w-fit font-label text-label-sm uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:text-muted-gold transition-colors duration-state-change"
          >
            <ArrowLeft className="w-4 h-4 text-light-primary dark:text-muted-gold" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-3xl">
              <Typography
                as="span"
                token="label-md"
                className="tracking-widest text-light-primary dark:text-muted-gold"
              >
                {eyebrow}
              </Typography>
              <Typography
                as="h1"
                token="display-lg"
                className="text-balance text-light-on-surface dark:text-dark-on-surface"
              >
                {title}
              </Typography>
              {description && (
                <Typography
                  as="p"
                  token="body-lg"
                  className="max-w-prose text-pretty text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  {description}
                </Typography>
              )}
            </div>

            {rightSlot && <div className="shrink-0">{rightSlot}</div>}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
