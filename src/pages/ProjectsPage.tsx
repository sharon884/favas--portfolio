import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { PageTransition } from '@/shared/ui/organisms/PageTransition';
import { PageHeroBanner } from '@/shared/ui/organisms/PageHeroBanner';
import { ProjectsSection } from '@/features/projects/components/ProjectsSection';

/** Dedicated Editorial Case Studies index page. */
export function ProjectsPage() {
  useDocumentTitle(`Featured Projects — ${CREATOR_PROFILE.fullName}`);

  return (
    <PageTransition>
      <PageHeroBanner
        eyebrow="Editorial Case Studies"
        title="Featured Creative Projects"
        description="In-depth visual productions across automotive reels, brand promotions, weddings, and commercial storytelling."
        surface="alabaster"
      />
      <ProjectsSection hideSectionHeader />
    </PageTransition>
  );
}
