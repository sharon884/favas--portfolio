import { Clapperboard, ExternalLink, Film, MapPin } from 'lucide-react';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import type { VideoItem } from '@/shared/types/portfolio';
import { ModalDialog } from '@/shared/ui/molecules/ModalDialog';
import { Typography } from '@/shared/ui/atoms/Typography';
import { Button } from '@/shared/ui/atoms/Button';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';

interface VideoPlayerModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

/** Theme-adaptive cinema video playback modal with MP4/embed playback and Instagram Reels link. */
export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  const isMp4 = Boolean(video?.embedUrl && video.embedUrl.endsWith('.mp4'));

  return (
    <ModalDialog
      open={Boolean(video)}
      onClose={onClose}
      eyebrow={video ? `${video.category.toUpperCase()} · ${video.duration}` : undefined}
      title={video?.title ?? 'Film Playback'}
      maxWidth="5xl"
      closeLabel="Close video player"
    >
      {video && (
        <div className="p-4 sm:p-6 flex flex-col gap-5">
          <div className="aspect-video bg-obsidian border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden relative flex items-center justify-center">
            {video.embedUrl ? (
              isMp4 ? (
                <video
                  src={video.embedUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              ) : (
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  className="w-full h-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )
            ) : (
              <>
                <MediaImage
                  src={video.thumb}
                  alt={video.title}
                  objectPosition={video.objectPosition}
                  className="opacity-35"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-obsidian/70 flex flex-col items-center justify-center gap-3 p-4 sm:p-6 text-center">
                  <Film className="w-9 h-9 sm:w-10 sm:h-10 text-muted-gold" aria-hidden="true" />
                  <Typography as="span" token="label-md" className="text-dark-on-surface">
                    {video.slot} — Reels &amp; Video Screening
                  </Typography>
                  <Typography
                    as="p"
                    token="body-sm"
                    className="text-dark-on-surface-variant max-w-md hidden sm:block"
                  >
                    Connect your hosted MP4 or embed URL in{' '}
                    <code className="text-muted-gold font-mono">portfolioData.ts</code> to stream
                    inline, or open the live Instagram Reels portfolio below.
                  </Typography>
                  {video.externalUrl && (
                    <Button
                      href={video.externalUrl}
                      target="_blank"
                      rel="noreferrer"
                      variant="primary"
                      size="sm"
                      className="mt-1 bg-muted-gold text-obsidian hover:bg-dark-primary"
                    >
                      <span>Watch on Instagram ({CREATOR_PROFILE.instagramHandle})</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Typography
              as="p"
              token="body-md"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-2xl"
            >
              {video.desc}
            </Typography>
            <div className="flex flex-wrap items-center gap-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
              <span className="inline-flex items-center gap-1.5 font-label text-label-sm">
                <MapPin
                  className="w-3.5 h-3.5 text-light-primary dark:text-muted-gold"
                  aria-hidden="true"
                />
                {video.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-label-sm">
                <Clapperboard
                  className="w-3.5 h-3.5 text-light-primary dark:text-muted-gold"
                  aria-hidden="true"
                />
                {video.specs}
              </span>
            </div>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
