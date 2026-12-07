import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { PageTransition } from '@/shared/ui/organisms/PageTransition';
import { PageHeroBanner } from '@/shared/ui/organisms/PageHeroBanner';
import { PhotoGallerySection } from '@/features/photography/components/PhotoGallerySection';
import { Button } from '@/shared/ui/atoms/Button';

/** Dedicated Photography Portfolio route screen. */
export function PhotographyPage() {
  useDocumentTitle(`Photography — ${CREATOR_PROFILE.fullName}`);

  return (
    <PageTransition>
      <PageHeroBanner
        eyebrow="Captured Moments"
        title="Photography Portfolio"
        description="Selected frames across portraiture, architecture, street observation, and commercial assignments in Dubai and Kerala."
        surface="white"
        rightSlot={
          <Button to="/explore" variant="secondary" size="md">
            Full Visual Archive
          </Button>
        }
      />
      <PhotoGallerySection hideSectionHeader showExploreLink={false} />
    </PageTransition>
  );
}
