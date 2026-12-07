import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { useSmoothScroll } from '@/shared/hooks/useSmoothScroll';
import { PageTransition } from '@/shared/ui/organisms/PageTransition';
import { HeroSection } from '@/features/hero/components/HeroSection';
import { PhotoGallerySection } from '@/features/photography/components/PhotoGallerySection';
import { VideoSection } from '@/features/videography/components/VideoSection';
import { ProjectsSection } from '@/features/projects/components/ProjectsSection';
import { AboutSection } from '@/features/about/components/AboutSection';
import { SkillsSection } from '@/features/about/components/SkillsSection';
import { ExperienceSection } from '@/features/about/components/ExperienceSection';
import { ContactSection } from '@/features/contact/components/ContactSection';

/** Flagship single-scroll portfolio home page uniting all curated sections. */
export function HomePage() {
  useDocumentTitle(
    `${CREATOR_PROFILE.fullName} — ${CREATOR_PROFILE.tagline} | ${CREATOR_PROFILE.location}`
  );

  const { hash } = useLocation();
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!hash) return;
    const timer = window.setTimeout(() => {
      scrollTo(hash);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash, scrollTo]);

  return (
    <PageTransition>
      <HeroSection />
      <PhotoGallerySection />
      <VideoSection />
      <ProjectsSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ContactSection />
    </PageTransition>
  );
}
