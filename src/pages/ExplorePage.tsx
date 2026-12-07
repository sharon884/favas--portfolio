import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { PageTransition } from '@/shared/ui/organisms/PageTransition';
import { PageHeroBanner } from '@/shared/ui/organisms/PageHeroBanner';
import { ExploreArchiveView } from '@/features/explore/components/ExploreArchiveView';

/** Dedicated Visual Archive page for browsing all photos, reels, and projects. */
export function ExplorePage() {
  useDocumentTitle(`Explore Archive — ${CREATOR_PROFILE.fullName}`);

  return (
    <PageTransition>
      <div className="flex flex-col flex-1">
        <PageHeroBanner
          eyebrow="Visual Archive"
          title="Explore All Work"
          description="Search across curated photography, Instagram Reels, automotive cuts, and brand production case studies."
          surface="white"
        />
        <ExploreArchiveView />
      </div>
    </PageTransition>
  );
}
