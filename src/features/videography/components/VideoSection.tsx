import { VIDEO_CATEGORIES } from '@/shared/data/portfolioData';
import { Container } from '@/shared/ui/atoms/Container';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { FilterTabs } from '@/shared/ui/molecules/FilterTabs';
import { RevealSection } from '@/shared/ui/organisms/RevealSection';
import { useVideoFilter } from '@/features/videography/hooks/useVideoFilter';
import { FeaturedShowreelCard } from '@/features/videography/components/FeaturedShowreelCard';
import { VideoCard } from '@/features/videography/components/VideoCard';
import { VideoPlayerModal } from '@/features/videography/components/VideoPlayerModal';

interface VideoSectionProps {
  hideSectionHeader?: boolean;
}

/** Videography & Productions showcase section adapting to warm-alabaster (light) and charcoal (dark). */
export function VideoSection({ hideSectionHeader = false }: VideoSectionProps) {
  const {
    activeCategory,
    setActiveCategory,
    featuredVideo,
    gridVideos,
    selectedVideo,
    openVideo,
    closeVideo,
  } = useVideoFilter();

  return (
    <section
      id="videos"
      className="bg-warm-alabaster dark:bg-charcoal py-12 sm:py-16 lg:py-28 border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <Container>
        <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          {!hideSectionHeader ? (
            <SectionHeader
              eyebrow="Motion & Direction"
              title="Videography & Reels"
              description="Instagram Reels, YouTube Shorts, automotive showcase edits, weddings, and brand promotions cut with hook-first pacing and beat-sync transitions."
            />
          ) : (
            <div />
          )}

          <FilterTabs
            options={VIDEO_CATEGORIES}
            activeValue={activeCategory}
            onChange={setActiveCategory}
            ariaLabel="Video Categories"
            layoutGroupId="video-category-pill"
            size="sm"
          />
        </RevealSection>

        <FeaturedShowreelCard
          video={featuredVideo}
          onPlay={() => openVideo(featuredVideo.originalIndex)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridVideos.map((video, idx) => (
            <VideoCard
              key={video.id}
              video={video}
              index={idx}
              onPlay={() => openVideo(video.originalIndex)}
            />
          ))}
        </div>
      </Container>

      <VideoPlayerModal video={selectedVideo} onClose={closeVideo} />
    </section>
  );
}
