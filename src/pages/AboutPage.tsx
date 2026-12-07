import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { PageTransition } from '@/shared/ui/organisms/PageTransition';
import { PageHeroBanner } from '@/shared/ui/organisms/PageHeroBanner';
import { AboutSection } from '@/features/about/components/AboutSection';
import { SkillsSection } from '@/features/about/components/SkillsSection';
import { ExperienceSection } from '@/features/about/components/ExperienceSection';
import { Button } from '@/shared/ui/atoms/Button';

/** Dedicated About, Skills & Experience page. */
export function AboutPage() {
  useDocumentTitle(`About & Experience — ${CREATOR_PROFILE.fullName}`);

  return (
    <PageTransition>
      <PageHeroBanner
        eyebrow="Profile & Credentials"
        title="Story, Craft & Journey"
        description={`${CREATOR_PROFILE.fullName} — ${CREATOR_PROFILE.tagline} based in ${CREATOR_PROFILE.fullLocation}.`}
        surface="white"
        rightSlot={
          <Button to="/contact" variant="primary" size="md">
            Start a Conversation
          </Button>
        }
      />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
    </PageTransition>
  );
}
