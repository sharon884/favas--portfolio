import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import type { VideoItem } from '@/shared/types/portfolio';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';
import { Typography } from '@/shared/ui/atoms/Typography';

interface VideoCardProps {
  video: VideoItem;
  index: number;
  onPlay: () => void;
}

/** Theme-adaptive videography card with animated hover scale and duration metadata. */
export function VideoCard({ video, index, onPlay }: VideoCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.2, 0, 0, 1],
      }}
      role="button"
      tabIndex={0}
      aria-label={`Play ${video.title}`}
      onClick={onPlay}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPlay();
        }
      }}
      className="group flex flex-col border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden bg-white dark:bg-obsidian cursor-pointer transition-colors duration-state-change hover:border-light-primary dark:hover:border-muted-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
    >
      <div className="aspect-video bg-light-surface-container dark:bg-dark-surface-container-low relative overflow-hidden">
        <MediaImage
          src={video.thumb}
          alt={video.title}
          objectPosition={video.objectPosition}
          className="transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-obsidian/35 flex items-center justify-center">
          <span className="w-12 h-12 rounded-full bg-obsidian/90 border border-muted-gold text-muted-gold flex items-center justify-center transition-transform duration-surface-enter group-hover:scale-110">
            <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="p-5 flex flex-col gap-1.5 border-t border-light-outline-variant dark:border-dark-outline-variant">
        <Typography as="span" token="label-sm" className="text-light-primary dark:text-muted-gold">
          {video.category} · {video.duration}
        </Typography>
        <Typography
          as="h3"
          token="headline-sm"
          className="text-light-on-surface dark:text-dark-on-surface"
        >
          {video.title}
        </Typography>
        <Typography
          as="p"
          token="body-sm"
          className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
        >
          {video.desc}
        </Typography>
      </div>
    </motion.article>
  );
}
