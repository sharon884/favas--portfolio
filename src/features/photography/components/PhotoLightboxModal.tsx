import { ArrowLeft, ArrowRight, Camera, MapPin } from 'lucide-react';
import type { PhotoItem } from '@/shared/types/portfolio';
import { ModalDialog } from '@/shared/ui/molecules/ModalDialog';
import { Button } from '@/shared/ui/atoms/Button';
import { Typography } from '@/shared/ui/atoms/Typography';
import { MediaImage } from '@/shared/ui/atoms/MediaImage';
import { useKeyboardShortcut } from '@/shared/hooks/useKeyboardShortcut';

interface PhotoLightboxModalProps {
  photo: PhotoItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

/** Theme-adaptive full-resolution photography lightbox modal with keyboard navigation. */
export function PhotoLightboxModal({
  photo,
  onClose,
  onPrev,
  onNext,
}: PhotoLightboxModalProps) {
  useKeyboardShortcut(Boolean(photo), {
    ArrowLeft: (e) => {
      e.preventDefault();
      onPrev();
    },
    ArrowRight: (e) => {
      e.preventDefault();
      onNext();
    },
  });

  return (
    <ModalDialog
      open={Boolean(photo)}
      onClose={onClose}
      eyebrow={photo ? `${photo.category.toUpperCase()} · ${photo.slot}` : undefined}
      title={photo?.title ?? 'Photo'}
      maxWidth="5xl"
      closeLabel="Close lightbox"
    >
      {photo && (
        <div className="p-6 flex flex-col gap-5">
          <div className="aspect-[16/10] bg-light-surface-container dark:bg-charcoal border border-light-outline-variant dark:border-dark-outline-variant rounded-sm overflow-hidden flex items-center justify-center">
            <MediaImage
              src={photo.src}
              alt={photo.title}
              objectFit="contain"
              loading="eager"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div className="flex flex-col gap-2">
              <Typography
                as="p"
                token="body-md"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                {photo.caption}
              </Typography>
              <div className="flex flex-wrap items-center gap-4 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <span className="inline-flex items-center gap-1.5 font-label text-label-sm">
                  <MapPin
                    className="w-3.5 h-3.5 text-light-primary dark:text-muted-gold"
                    aria-hidden="true"
                  />
                  {photo.location}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-label-sm">
                  <Camera
                    className="w-3.5 h-3.5 text-light-primary dark:text-muted-gold"
                    aria-hidden="true"
                  />
                  {photo.cameraSpec}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button variant="icon" size="icon" aria-label="Previous image" onClick={onPrev}>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </Button>
              <Button variant="icon" size="icon" aria-label="Next image" onClick={onNext}>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
