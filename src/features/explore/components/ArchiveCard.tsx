import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Play } from 'lucide-react';
import type { ArchiveEntry } from '@/shared/types/portfolio';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';
import { Typography } from '@/shared/ui/atoms/Typography';

interface ArchiveCardProps {
  item: ArchiveEntry;
  index: number;
  onSelect: (item: ArchiveEntry) => void;
}

/** Theme-adaptive Visual Archive card inspired by the explore archive screens. */
export function ArchiveCard({ item, index, onSelect }: ArchiveCardProps) {
  const ActionIcon =
    item.type === 'video' ? Play : item.type === 'project' ? ArrowUpRight : Maximize2;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.38,
        delay: Math.min(index * 0.04, 0.28),
        ease: [0.2, 0, 0, 1],
      }}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className="group border border-light-outline-variant dark:border-dark-outline-variant rounded-sm bg-white dark:bg-charcoal overflow-hidden cursor-pointer transition-colors duration-state-change hover:border-light-primary dark:hover:border-muted-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold flex flex-col"
    >
      <div className="aspect-[4/3] bg-light-surface-container dark:bg-dark-surface-container-low relative overflow-hidden">
        <MediaImage
          src={item.src}
          alt={item.title}
          objectPosition={item.objectPosition}
          className="transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
        />
        <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 dark:bg-obsidian/85 border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-muted-gold flex items-center justify-center opacity-95 group-hover:border-light-primary dark:group-hover:border-muted-gold transition-colors">
          <ActionIcon
            className={item.type === 'video' ? 'w-4 h-4 fill-current ml-0.5' : 'w-4 h-4'}
            aria-hidden="true"
          />
        </span>
      </div>

      <div className="p-4 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-4 flex-1">
        <div className="min-w-0">
          <Typography
            as="span"
            token="label-sm"
            className="text-light-primary dark:text-muted-gold block truncate"
          >
            {item.type} · {item.category}
          </Typography>
          <Typography
            as="h2"
            token="title-lg"
            className="font-headline text-light-on-surface dark:text-dark-on-surface truncate mt-0.5"
          >
            {item.title}
          </Typography>
        </div>
        <Typography
          as="span"
          token="label-sm"
          className="text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0 text-right"
        >
          {item.location}
        </Typography>
      </div>
    </motion.article>
  );
}
