import { Play, PlayCircle } from 'lucide-react';
import type { VideoItem } from '@/shared/types/portfolio';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';
import { Typography } from '@/shared/ui/atoms/Typography';
import { RevealSection } from '@/shared/ui/organisms/RevealSection';

interface FeaturedShowreelCardProps {
  video: VideoItem;
  onPlay: () => void;
}

/** Theme-adaptive 21:9 featured showreel card with centered gold play action. */
export function FeaturedShowreelCard({ video, onPlay }: FeaturedShowreelCardProps) {
  return (
    <RevealSection>
      <article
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
        className="group relative mb-10 border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden bg-white dark:bg-obsidian cursor-pointer transition-colors duration-state-change hover:border-light-primary dark:hover:border-muted-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold"
      >
        <div className="aspect-video lg:aspect-[21/9] bg-light-surface-container dark:bg-dark-surface-container-low relative overflow-hidden">
          <MediaImage
            src={video.thumb}
            alt={video.title}
            objectPosition={video.objectPosition}
            className="transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-obsidian/35 flex items-center justify-center">
            <span className="w-16 h-16 rounded-full bg-muted-gold text-obsidian flex items-center justify-center transition-transform duration-surface-enter group-hover:scale-110 shadow-lg">
              <Play className="w-7 h-7 fill-current ml-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>

        <div className="p-6 lg:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-light-outline-variant dark:border-dark-outline-variant bg-white dark:bg-obsidian">
          <div className="flex flex-col gap-1">
            <Typography
              as="span"
              token="label-sm"
              className="text-light-primary dark:text-muted-gold"
            >
              Featured Reel · {video.category} · {video.duration}
            </Typography>
            <Typography
              as="h3"
              token="headline-md"
              className="text-light-on-surface dark:text-dark-on-surface"
            >
              {video.title}
            </Typography>
            <Typography
              as="p"
              token="body-md"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              {video.desc}
            </Typography>
          </div>

          <span className="inline-flex items-center gap-2 font-label text-label-lg uppercase tracking-wider text-light-primary dark:text-muted-gold shrink-0">
            <span>Watch Film</span>
            <PlayCircle className="w-4 h-4" aria-hidden="true" />
          </span>
        </div>
      </article>
    </RevealSection>
  );
}
