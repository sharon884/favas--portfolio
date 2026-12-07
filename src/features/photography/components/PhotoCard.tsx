import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { PhotoItem } from '@/shared/types/portfolio';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';
import { Typography } from '@/shared/ui/atoms/Typography';
import { cn } from '@/shared/lib/cn';

interface PhotoCardProps {
  photo: PhotoItem;
  index: number;
  onSelect: () => void;
}

/** Theme-adaptive masonry photography card with smooth scale reveal and lightbox trigger. */
export function PhotoCard({ photo, index, onSelect }: PhotoCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.2, 0, 0, 1],
      }}
      role="button"
      tabIndex={0}
      aria-label={`View ${photo.title} in lightbox`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      className="break-inside-avoid group relative border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden bg-white dark:bg-charcoal cursor-pointer transition-colors duration-state-change hover:border-light-primary dark:hover:border-muted-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
    >
      <div
        className={cn(
          photo.aspect,
          'bg-light-surface-container dark:bg-dark-surface-container-low overflow-hidden'
        )}
      >
        <MediaImage
          src={photo.src}
          alt={photo.title}
          objectPosition={photo.objectPosition}
          className="transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
        />
      </div>
      <div className="p-4 flex items-center justify-between gap-3 border-t border-light-outline-variant dark:border-dark-outline-variant bg-white dark:bg-charcoal">
        <div className="min-w-0">
          <Typography
            as="h3"
            token="title-lg"
            className="font-headline text-light-on-surface dark:text-dark-on-surface truncate"
          >
            {photo.title}
          </Typography>
          <Typography
            as="p"
            token="body-sm"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant capitalize truncate"
          >
            {photo.category} · {photo.location}
          </Typography>
        </div>
        <Maximize2
          className="w-4 h-4 text-light-primary dark:text-muted-gold shrink-0 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </motion.article>
  );
}
