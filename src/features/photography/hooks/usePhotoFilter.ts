import { useCallback, useMemo, useState } from 'react';
import { PHOTOS } from '@/shared/data/portfolioData';
import type { PhotoCategory, PhotoItem } from '@/shared/types/portfolio';

export interface IndexedPhotoItem extends PhotoItem {
  originalIndex: number;
}

/** Manages category filtering, keyword search, and lightbox index state for photography. */
export function usePhotoFilter(initialCategory: PhotoCategory = 'all') {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo<IndexedPhotoItem[]>(() => {
    const query = searchQuery.trim().toLowerCase();

    return PHOTOS.map((photo, originalIndex) => ({ ...photo, originalIndex })).filter(
      (photo) => {
        const matchesCategory =
          activeCategory === 'all' || photo.category === activeCategory;
        const matchesSearch =
          !query ||
          photo.title.toLowerCase().includes(query) ||
          photo.category.toLowerCase().includes(query) ||
          photo.caption.toLowerCase().includes(query) ||
          photo.location.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
      }
    );
  }, [activeCategory, searchQuery]);

  const resetFilters = useCallback(() => {
    setActiveCategory('all');
    setSearchQuery('');
  }, []);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const nextPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev + 1) % PHOTOS.length
    );
  }, []);

  const prevPhoto = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + PHOTOS.length) % PHOTOS.length
    );
  }, []);

  return {
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    filteredPhotos,
    resetFilters,
    lightboxIndex,
    activeLightboxItem: lightboxIndex !== null ? PHOTOS[lightboxIndex] : null,
    openLightbox,
    closeLightbox,
    nextPhoto,
    prevPhoto,
  };
}
