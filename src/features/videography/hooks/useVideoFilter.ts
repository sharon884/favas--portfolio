import { useCallback, useMemo, useState } from 'react';
import { VIDEOS } from '@/shared/data/portfolioData';
import type { VideoCategory, VideoItem } from '@/shared/types/portfolio';

export interface IndexedVideoItem extends VideoItem {
  originalIndex: number;
}

/** Manages video category filtering and playback modal state. */
export function useVideoFilter(initialCategory: VideoCategory = 'all') {
  const [activeCategory, setActiveCategory] = useState<VideoCategory>(initialCategory);
  const [selectedVideoIndex, setSelectedVideoIndex] = useState<number | null>(null);

  const featuredVideo = useMemo<IndexedVideoItem>(() => {
    const idx = VIDEOS.findIndex((v) => v.featured);
    const resolvedIdx = idx >= 0 ? idx : 0;
    return { ...VIDEOS[resolvedIdx], originalIndex: resolvedIdx };
  }, []);

  const gridVideos = useMemo<IndexedVideoItem[]>(() => {
    return VIDEOS.map((video, originalIndex) => ({ ...video, originalIndex })).filter(
      (video) =>
        video.originalIndex !== featuredVideo.originalIndex &&
        (activeCategory === 'all' || video.category === activeCategory)
    );
  }, [activeCategory, featuredVideo.originalIndex]);

  const openVideo = useCallback((index: number) => {
    setSelectedVideoIndex(index);
  }, []);

  const closeVideo = useCallback(() => {
    setSelectedVideoIndex(null);
  }, []);

  return {
    activeCategory,
    setActiveCategory,
    featuredVideo,
    gridVideos,
    selectedVideo: selectedVideoIndex !== null ? VIDEOS[selectedVideoIndex] : null,
    openVideo,
    closeVideo,
  };
}
