import { Link } from 'react-router-dom';
import { PHOTO_CATEGORIES } from '@/shared/data/portfolioData';
import { Container } from '@/shared/ui/atoms/Container';
import { Button } from '@/shared/ui/atoms/Button';
import { Typography } from '@/shared/ui/atoms/Typography';
import { SectionHeader } from '@/shared/ui/molecules/SectionHeader';
import { SearchInput } from '@/shared/ui/molecules/SearchInput';
import { FilterTabs } from '@/shared/ui/molecules/FilterTabs';
import { RevealSection } from '@/shared/ui/organisms/RevealSection';
import { usePhotoFilter } from '@/features/photography/hooks/usePhotoFilter';
import { PhotoCard } from '@/features/photography/components/PhotoCard';
import { PhotoLightboxModal } from '@/features/photography/components/PhotoLightboxModal';

interface PhotoGallerySectionProps {
  showExploreLink?: boolean;
  hideSectionHeader?: boolean;
}

/** Photography portfolio section adapting cleanly between white/alabaster and dark obsidian themes. */
export function PhotoGallerySection({
  showExploreLink = true,
  hideSectionHeader = false,
}: PhotoGallerySectionProps) {
  const {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    filteredPhotos,
    resetFilters,
    activeLightboxItem,
    openLightbox,
    closeLightbox,
    nextPhoto,
    prevPhoto,
  } = usePhotoFilter();

  return (
    <section
      id="photography"
      className="bg-light-surface-container-low dark:bg-obsidian py-12 sm:py-16 lg:py-28 border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change"
    >
      <Container>
        <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          {!hideSectionHeader ? (
            <SectionHeader
              eyebrow="Captured Moments"
              title="Photography Portfolio"
              description="Selected frames across portraiture, architecture, street observation, and commercial assignments retouched in Lightroom, Hypic, and PicsArt."
            />
          ) : (
            <div>
              <Typography
                as="p"
                token="body-md"
                className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                Showing {filteredPhotos.length} curated frames across genres.
              </Typography>
            </div>
          )}

          <div className="w-full lg:w-80">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search photos, locations..."
              ariaLabel="Search photography portfolio"
              surface="elevated"
            />
          </div>
        </RevealSection>

        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant pb-4">
          <FilterTabs
            options={PHOTO_CATEGORIES}
            activeValue={activeCategory}
            onChange={setActiveCategory}
            ariaLabel="Photography Categories"
            layoutGroupId="photo-category-pill"
            size="md"
          />

          {showExploreLink && (
            <Link
              to="/explore"
              className="font-label text-label-sm uppercase tracking-wider text-light-primary hover:text-obsidian dark:text-muted-gold dark:hover:text-dark-on-surface transition-colors shrink-0"
            >
              Open Full Explore →
            </Link>
          )}
        </div>

        {filteredPhotos.length > 0 ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredPhotos.map((photo, idx) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                index={idx}
                onSelect={() => openLightbox(photo.originalIndex)}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 px-6 text-center border border-light-outline-variant dark:border-dark-outline-variant rounded-sm bg-white dark:bg-charcoal flex flex-col items-center gap-3">
            <Typography
              as="h3"
              token="headline-sm"
              className="text-light-on-surface dark:text-dark-on-surface"
            >
              No matching frames found
            </Typography>
            <Typography
              as="p"
              token="body-md"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Try clearing your search or switching to All categories.
            </Typography>
            <Button variant="primary" size="md" onClick={resetFilters} className="mt-2">
              Reset Filter
            </Button>
          </div>
        )}
      </Container>

      <PhotoLightboxModal
        photo={activeLightboxItem}
        onClose={closeLightbox}
        onPrev={prevPhoto}
        onNext={nextPhoto}
      />
    </section>
  );
}
