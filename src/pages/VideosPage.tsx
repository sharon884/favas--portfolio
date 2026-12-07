import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { PageTransition } from '@/shared/ui/organisms/PageTransition';
import { PageHeroBanner } from '@/shared/ui/organisms/PageHeroBanner';
import { VideoSection } from '@/features/videography/components/VideoSection';
import { Button } from '@/shared/ui/atoms/Button';

/** Dedicated Videography & Reels Productions screen. */
export function VideosPage() {
  useDocumentTitle(`Videography & Reels — ${CREATOR_PROFILE.fullName}`);

  return (
    <PageTransition>
      <PageHeroBanner
        eyebrow="Motion & Direction"
        title="Videography & Reels"
        description="Instagram Reels, YouTube Shorts, automotive showcase cuts, wedding highlights, and commercial brand content."
        surface="white"
        rightSlot={
          <Button to="/contact" variant="primary" size="md">
            Book a Shoot
          </Button>
        }
      />
      <VideoSection hideSectionHeader />
    </PageTransition>
  );
}
