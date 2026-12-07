export type ThemeMode = 'light' | 'dark';

export type PhotoCategory =
  | 'all'
  | 'portrait'
  | 'landscape'
  | 'street'
  | 'travel'
  | 'lifestyle'
  | 'event'
  | 'product'
  | 'creative';

export type VideoCategory =
  | 'all'
  | 'promotional'
  | 'reels'
  | 'events'
  | 'brand'
  | 'travel'
  | 'automotive';

export type ArchiveMediaType = 'all' | 'photo' | 'video' | 'project';

export interface PhotoItem {
  id: string;
  slot: string;
  category: Exclude<PhotoCategory, 'all'>;
  aspect: string;
  title: string;
  caption: string;
  location: string;
  cameraSpec: string;
  year: string;
  src: string;
  objectPosition?: 'center' | 'top';
}

export interface VideoItem {
  id: string;
  slot: string;
  category: Exclude<VideoCategory, 'all'>;
  duration: string;
  title: string;
  desc: string;
  location: string;
  client: string;
  specs: string;
  thumb: string;
  embedUrl: string;
  externalUrl?: string;
  featured?: boolean;
  objectPosition?: 'center' | 'top';
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  slot: string;
  category: string;
  title: string;
  role: string;
  client: string;
  location: string;
  year: string;
  desc: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  cover: string;
  coverPosition?: 'center' | 'top';
  galleryImgs: {
    src: string;
    caption: string;
    objectPosition?: 'center' | 'top';
  }[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  type: string;
  role: string;
  organization: string;
  summary: string;
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  year: string;
  href?: string;
}

export interface SoftwareTool {
  name: string;
  specialty: string;
  proficiency: string;
}

export interface ArchiveEntry {
  id: string;
  type: Exclude<ArchiveMediaType, 'all'>;
  category: string;
  title: string;
  subtitle: string;
  location: string;
  year: string;
  src: string;
  objectPosition?: 'center' | 'top';
  refIndex?: number;
  projectSlug?: string;
}
