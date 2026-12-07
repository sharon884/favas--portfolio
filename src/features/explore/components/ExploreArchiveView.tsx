import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PHOTOS, VIDEOS } from '@/shared/data/portfolioData';
import type { ArchiveEntry } from '@/shared/types/portfolio';
import { Container } from '@/shared/ui/atoms/Container';
import { Button } from '@/shared/ui/atoms/Button';
import { Typography } from '@/shared/ui/atoms/Typography';
import { SearchInput } from '@/shared/ui/molecules/SearchInput';
import { FilterTabs } from '@/shared/ui/molecules/FilterTabs';
import {
  ARCHIVE_TYPE_OPTIONS,
  useArchiveFilter,
} from '@/features/explore/hooks/useArchiveFilter';
import { ArchiveCard } from '@/features/explore/components/ArchiveCard';
import { PhotoLightboxModal } from '@/features/photography/components/PhotoLightboxModal';
import { VideoPlayerModal } from '@/features/videography/components/VideoPlayerModal';

/** Theme-adaptive unified Explore Archive view combining Photos, Videos, and Projects. */
export function ExploreArchiveView() {
  const navigate = useNavigate();
  const {
    activeType,
    setActiveType,
    searchQuery,
    setSearchQuery,
    filteredItems,
    resetFilters,
  } = useArchiveFilter();

  const [photoIdx, setPhotoIdx] = useState<number | null>(null);
  const [videoIdx, setVideoIdx] = useState<number | null>(null);

  const handleSelectItem = (item: ArchiveEntry) => {
    if (item.type === 'photo' && item.refIndex !== undefined) {
      setPhotoIdx(item.refIndex);
      return;
    }
    if (item.type === 'video' && item.refIndex !== undefined) {
      setVideoIdx(item.refIndex);
      return;
    }
    if (item.type === 'project' && item.projectSlug) {
      navigate(`/projects/${item.projectSlug}`);
    }
  };

  return (
    <section className="bg-light-surface-container-low dark:bg-obsidian py-8 sm:py-12 lg:py-16 flex-1 border-b border-light-outline-variant dark:border-dark-outline-variant transition-colors duration-state-change">
      <Container className="flex flex-col gap-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search title, genre, or location..."
              ariaLabel="Search visual archive"
              surface="elevated"
            />
          </div>

          <div className="lg:col-span-6 flex items-center justify-between lg:justify-end gap-4 overflow-x-auto pb-1 lg:pb-0">
            <FilterTabs
              options={ARCHIVE_TYPE_OPTIONS}
              activeValue={activeType}
              onChange={setActiveType}
              ariaLabel="Archive Media Type"
              layoutGroupId="archive-type-pill"
              size="sm"
              inactiveSurface="elevated"
              className="flex-nowrap"
            />
            <Typography
              as="span"
              token="label-sm"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0 hidden sm:inline"
            >
              {filteredItems.length} Works
            </Typography>
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredItems.map((item, idx) => (
              <ArchiveCard
                key={item.id}
                item={item}
                index={idx}
                onSelect={handleSelectItem}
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
              No archive entries match your filter
            </Typography>
            <Typography
              as="p"
              token="body-md"
              className="text-light-on-surface-variant dark:text-dark-on-surface-variant"
            >
              Try a different search keyword or reset back to All media types.
            </Typography>
            <Button variant="primary" size="md" onClick={resetFilters} className="mt-2">
              Reset Archive Filter
            </Button>
          </div>
        )}
      </Container>

      <PhotoLightboxModal
        photo={photoIdx !== null ? PHOTOS[photoIdx] : null}
        onClose={() => setPhotoIdx(null)}
        onPrev={() =>
          setPhotoIdx((prev) =>
            prev === null ? 0 : (prev - 1 + PHOTOS.length) % PHOTOS.length
          )
        }
        onNext={() =>
          setPhotoIdx((prev) => (prev === null ? 0 : (prev + 1) % PHOTOS.length))
        }
      />

      <VideoPlayerModal
        video={videoIdx !== null ? VIDEOS[videoIdx] : null}
        onClose={() => setVideoIdx(null)}
      />
    </section>
  );
}
