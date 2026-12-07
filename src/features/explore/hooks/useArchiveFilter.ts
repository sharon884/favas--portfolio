import { useMemo, useState } from 'react';
import { ARCHIVE_ITEMS } from '@/shared/data/portfolioData';
import type { ArchiveEntry, ArchiveMediaType } from '@/shared/types/portfolio';

export const ARCHIVE_TYPE_OPTIONS: { value: ArchiveMediaType; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'photo', label: 'Photos' },
  { value: 'video', label: 'Videos' },
  { value: 'project', label: 'Projects' },
];

/** Manages search and media-type filtering for the full visual archive screen. */
export function useArchiveFilter(initialType: ArchiveMediaType = 'all') {
  const [activeType, setActiveType] = useState<ArchiveMediaType>(initialType);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo<ArchiveEntry[]>(() => {
    const query = searchQuery.trim().toLowerCase();
    return ARCHIVE_ITEMS.filter((item) => {
      const matchesType = activeType === 'all' || item.type === activeType;
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query);

      return matchesType && matchesSearch;
    });
  }, [activeType, searchQuery]);

  const resetFilters = () => {
    setActiveType('all');
    setSearchQuery('');
  };

  return {
    activeType,
    setActiveType,
    searchQuery,
    setSearchQuery,
    filteredItems,
    resetFilters,
  };
}
