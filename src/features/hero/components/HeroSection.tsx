import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Instagram } from 'lucide-react';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { Container } from '@/shared/ui/atoms/Container';
import { Typography } from '@/shared/ui/atoms/Typography';
import { StatusDot } from '@/shared/ui/atoms/StatusDot';
import { Button } from '@/shared/ui/atoms/Button';
import { InfoMetaBlock } from '@/shared/ui/molecules/InfoMetaBlock';
import { useSmoothScroll } from '@/shared/hooks/useSmoothScroll';

/** Mobile-first editorial hero section showcasing Mohammed Favas P's casual portrait and Dubai availability. */
export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.08]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative bg-white text-light-on-surface dark:bg-obsidian dark:text-dark-on-surface border-b border-light-outline-variant dark:border-dark-outline-variant overflow-hidden transition-colors duration-state-change"
    >
      <Container className="py-8 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-7 flex flex-col gap-5 sm:gap-6"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Typography
                as="span"
                token="label-sm"
                className="sm:text-label-md tracking-widest text-light-primary dark:text-muted-gold"
              >
                {CREATOR_PROFILE.location}
              </Typography>
              <span
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
                aria-hidden="true"
              >
                /
              </span>
              <span className="inline-flex items-center gap-2 font-label text-label-sm sm:text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
                <StatusDot tone="success" pulse={!prefersReducedMotion} />
                {CREATOR_PROFILE.availabilityLabel}
              </span>
            </div>

            <div className="flex flex-col gap-2.5 sm:gap-3">
              <Typography
                as="p"
                token="label-md"
                className="sm:text-title-md tracking-widest text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {CREATOR_PROFILE.fullName} — {CREATOR_PROFILE.tagline}
              </Typography>
              <Typography
                as="h1"
                token="display-lg"
                className="text-light-on-surface dark:text-dark-on-surface text-balance"
              >
                {CREATOR_PROFILE.headline}
              </Typography>
            </div>

            <Typography
              as="p"
              token="body-md"
              className="sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty"
            >
              {CREATOR_PROFILE.heroIntro}
            </Typography>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <Button
                to="/explore"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto min-h-[48px]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => scrollTo('#contact')}
                className="w-full sm:w-auto min-h-[48px]"
              >
                <span>Get in Touch</span>
              </Button>
            </div>

            <div className="pt-2 sm:pt-4">
              <InfoMetaBlock
                label="Based In"
                value={CREATOR_PROFILE.fullLocation}
                description={CREATOR_PROFILE.availabilityNote}
                bordered
                className="max-w-md"
              />
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] max-h-[460px] sm:max-h-[540px] lg:max-h-none rounded-sm overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container dark:bg-charcoal">
              <motion.img
                style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
                src={CREATOR_PROFILE.images.heroCasual}
                alt={`${CREATOR_PROFILE.fullName} — casual outdoor lifestyle portrait`}
                className="w-full h-full object-cover object-top will-change-transform"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-obsidian/90 via-obsidian/50 to-transparent flex items-end justify-between gap-4">
                <a
                  href={CREATOR_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group/ig"
                >
                  <span className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-wider text-muted-gold group-hover/ig:underline">
                    <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                    {CREATOR_PROFILE.instagramHandle}
                  </span>
                  <span className="font-headline text-title-lg text-white block">
                    Reels · Automotive · Events
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => scrollTo('#photography')}
                  className="inline-flex items-center gap-1.5 font-label text-label-sm uppercase tracking-wider text-white hover:text-muted-gold transition-colors min-h-[36px]"
                >
                  <span>Scroll</span>
                  <ArrowDown className="w-3.5 h-3.5 text-muted-gold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
