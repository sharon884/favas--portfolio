import { CREATOR_PROFILE } from '@/shared/config/creatorProfile';
import type {
  ArchiveEntry,
  EducationItem,
  ExperienceItem,
  PhotoCategory,
  PhotoItem,
  ProjectCaseStudy,
  SoftwareTool,
  VideoCategory,
  VideoItem,
} from '@/shared/types/portfolio';

/**
 * Replaceable Portfolio Media & Content Dataset
 * ---------------------------------------------------------------------------
 * Replace `src`, `thumb`, `cover`, `embedUrl`, or `externalUrl` below with
 * your real shoot files in `public/images/`, `public/videos/`, or stream URLs.
 */
export const MEDIA_ASSETS = {
  // Creator personal portraits (stored locally in public/images/)
  creatorHeroCasual: CREATOR_PROFILE.images.heroCasual,
  creatorAboutCasual: CREATOR_PROFILE.images.aboutCasual,
  creatorFormalHeadshot: CREATOR_PROFILE.images.formalHeadshot,
  creatorMobileStudio: CREATOR_PROFILE.images.mobileCreatorCutout,

  // Sample editorial/commercial reference frames (ready to replace with your shoot stills)
  heroDubaiDusk:
    'https://lh3.googleusercontent.com/aida/ALJJyrACQ1t15O-yV9Bw0gmHzzIrn5--GNoKhEIGUNAP_GC7ws-yS917EPJSTwHYs7uSghIMA7PblFAaymmjUcoBiWpNUQFBTQ9LJpWjYgcZtgHHU5xbzTV_AJ7jsLvX6aD-3A_KGNQvAArsU_ivNDkI8_QTwyFWHznRt_BsIE_eC8zzGBRvlDOECxgP2zJ_rCv9-jOYrNeCGBcm3iJW9OieHvp6PtjI-diCNZIy065fvXyrEkatz-6kwfNhZQ',
  desertDunes:
    'https://lh3.googleusercontent.com/aida/ALJJyrCB1IwK4uhujZa6CniJVW959yb2YAv6shmjb-fzKzt0GPzsN62Pohk687WcdwMwt95V_0yjSc92z0mmHYb3yN2zlULWmDFj4vScoSh0JVjkaHHCQIIAaSBFGrn6gQ94zCi8IdrAGB8zLJ16ViN2IZTBhrPV6XKNrwsAKmIi4twUxhcXb4z2zHDVzzZsoUy8ck_UuNGJzu5Zm_YnwdetIxi9PBXca3sPYeIKJHruxQFKIVlr0bmn9X-xZVkkJQ',
  streetAlFahidi:
    'https://lh3.googleusercontent.com/aida/ALJJyrCe9_AHtbGMvWhaZ-t1gfDN_WZy8ka5zCxEPvnfXUGmZzyR-cUzk8VUtmuqr9In7fTWpOUnE7wdQzzcnDetVGiUQ_QYXMk2dSuA7fULHeYimmNJ-A6Q5V9dlW4hqnY5fjr_zsM3N8hXFAF6hHYwDqebVyJai5TChz-8sd6ZyKa_KxuJ_QhrY3EScN9f1I0O__11xxXHOI3nsKQrSvjF_a-OBP4t3wpxzbSlmHuBzM1VK8k0xNqsNyH10_EW13rd6A',
  productFragrance:
    'https://lh3.googleusercontent.com/aida/ALJJyrAlV-cOsrdHLwTYMPDmJLZ3KZXvu_ErLZZ6mwnHz77WpVg4jhkC8bFjaEFhEAR4GhEOQvSa8O08JS2yuItahSqmX9-xWFgWs-3iXl2SN6XtAk4jLgkh1DH5x76-iU4jsq236BdjPWTftEoJ4BgTpvC6EWNvEFNH4zMaJtW8QP6UcPKzJz6d2MFAgU1tKpmnSdll7_iyfOhHGSLKRr8CcllG7VN-k7qAcpazjGnYFCT1NYc1BkR_ioCoK2XD7jim14Gq',
  travelCoast:
    'https://lh3.googleusercontent.com/aida/ALJJyrCYYwYJoOO2QqgzPsJ3afcvj3RurwZjZKFehaDMHqtJVeosR66ejlgbARgMzpVajhxXV0Du216XDZEPca1O_CfgVt3kTJpm2HRgfnguHjZbb1zLqodY8zt8cEA7S-HKocoVfM0qJeIhlJMajzcZX4werUGt13frBQI31DskYTKBtf2fDUaWzAuLqAKQ0VRzvDG6rA4vObz-WiimQ_aMPHoGUeHyqTqqvwTncHLeVSO0VTESfkOwGXMktTdfZQ',
  lifestyleCoffee:
    'https://lh3.googleusercontent.com/aida/ALJJyrC47ofZjyqe6C4mdCaqU6rlNcAEUBagRxUgRQBi2Wvea7Fjypdr2UNp6VmpNmuYTFwRayAq7au2vTiJAaIQFlF1Yo8NG8fBkaq5QO8wASpke4Hz0M30rOqpyJj4HwpchG3mB5L9HR2RPc6RqIzDiV9PL5Y1wJwyUstB6e3U6aDwJD2MMSABXYIbfiR4FI2yrQkIyhsF1KVMAR1C6BBwOei_Pg6M1nKOKrYvLlQ_BKlOsCg89m4UZfbFk4aZdMltTqw',
  showreelThumb:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1MAU3CDD_brkIKx5BdVSR8L0H17Oxgg-WfMV5BggACTcd2m3NrWfmpIEu6OE2KYIYcLQS8JYP9BunjWhPoM_-7Uh-6-Cx5QPhGZe_XTBRwK8PASoxgUARceeqO2n8jF6btnYFa0UkecP6YBYzGmRB2vfk1LY6diXbeH8z2lgwAAGvhawQ9AJ44xhdSAP5X0OaVB8QaPKR3wUeDBUxGfDg8Dt0udsWwB7ifq5CifQd682khHNUPc_fzxxVRJI-',
  projectCampaignCover:
    'https://lh3.googleusercontent.com/aida/ALJJyrCQHJy5Q8niKD6ow4iFnG_p0STPrlgBlA_tq9LrehWTC6dhTlRuEdcGOHR3-jkYy14qurwILpUcR7SucjaxP1_09IkH_azApD4t6og0DAl64TxrUbW9QrHVEWm1GIrk-Tdy1pXHe2V3Qjmtn-F8dWLiPWDs5SVvnrh5khgr9g9AjkjJVXtKQtdeTA6tz0cLUP3opJ5tXvL3YOZIU8o8KuT8c5SvpnHA7kf1TskaAGyrEqymTuyyoxGRSeulyHaMdMQ',
} as const;

export const PHOTO_CATEGORIES: { value: PhotoCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'portrait', label: 'Portrait' },
  { value: 'landscape', label: 'Landscape' },
  { value: 'street', label: 'Street' },
  { value: 'travel', label: 'Travel' },
  { value: 'lifestyle', label: 'Lifestyle' },
  { value: 'event', label: 'Event' },
  { value: 'product', label: 'Product' },
  { value: 'creative', label: 'Creative' },
];

export const VIDEO_CATEGORIES: { value: VideoCategory; label: string }[] = [
  { value: 'all', label: 'All Films' },
  { value: 'reels', label: 'Reels & Shorts' },
  { value: 'automotive', label: 'Automotive' },
  { value: 'events', label: 'Weddings & Events' },
  { value: 'brand', label: 'Brand Content' },
  { value: 'promotional', label: 'Promotional' },
  { value: 'travel', label: 'Travel Films' },
];

export const PHOTOS: PhotoItem[] = [
  {
    id: 'photo-01',
    slot: 'PHOTO-01',
    category: 'portrait',
    aspect: 'aspect-[3/4]',
    title: 'Stone & Sunlight Study',
    caption: 'Casual outdoor editorial portrait with warm tonal balance in Adobe Lightroom.',
    location: 'Kerala, India',
    cameraSpec: 'Mobile Portrait · Natural Sunlight · Lightroom',
    year: '2026',
    src: MEDIA_ASSETS.creatorAboutCasual,
    objectPosition: 'top',
  },
  {
    id: 'photo-02',
    slot: 'PHOTO-02',
    category: 'landscape',
    aspect: 'aspect-[16/10]',
    title: 'Al Marmoom First Light',
    caption: 'Wind-sculpted desert dunes graded for warm golden contrast.',
    location: 'Al Marmoom Reserve, Dubai',
    cameraSpec: '24mm · f/1.8 · Color Graded',
    year: '2026',
    src: MEDIA_ASSETS.desertDunes,
  },
  {
    id: 'photo-03',
    slot: 'PHOTO-03',
    category: 'street',
    aspect: 'aspect-[4/5]',
    title: 'Al Fahidi Geometry',
    caption: 'Historic wind-tower shadows captured for vertical story covers.',
    location: 'Al Fahidi Historical District',
    cameraSpec: '26mm · f/1.8 · 1/640s',
    year: '2025',
    src: MEDIA_ASSETS.streetAlFahidi,
  },
  {
    id: 'photo-04',
    slot: 'PHOTO-04',
    category: 'product',
    aspect: 'aspect-square',
    title: 'Amber & Travertine',
    caption: 'Commercial product cover frame retouched in Lightroom & PicsArt.',
    location: 'Dubai Design District',
    cameraSpec: '48mm · Portrait Mode · Retouched',
    year: '2026',
    src: MEDIA_ASSETS.productFragrance,
  },
  {
    id: 'photo-05',
    slot: 'PHOTO-05',
    category: 'creative',
    aspect: 'aspect-[3/4]',
    title: 'Mobile Creator Behind the Lens',
    caption: 'Stylized cover & thumbnail portrait cutout edited with PicsArt and Hypic.',
    location: 'Creator Studio',
    cameraSpec: 'Mobile Cutout · Hypic & PicsArt Cover',
    year: '2026',
    src: MEDIA_ASSETS.creatorMobileStudio,
    objectPosition: 'top',
  },
  {
    id: 'photo-06',
    slot: 'PHOTO-06',
    category: 'lifestyle',
    aspect: 'aspect-[3/4]',
    title: 'Morning Pour-Over',
    caption: 'Warm lifestyle storytelling frame for hospitality social feeds.',
    location: 'Jumeirah, Dubai',
    cameraSpec: '35mm · Natural Ambient Light',
    year: '2025',
    src: MEDIA_ASSETS.lifestyleCoffee,
  },
  {
    id: 'photo-07',
    slot: 'PHOTO-07',
    category: 'travel',
    aspect: 'aspect-[3/2]',
    title: 'Arabian Gulf Dusk',
    caption: 'Traditional dhow silhouette crafted for travel reel cover art.',
    location: 'Dubai Creek',
    cameraSpec: '77mm Tele · 1/400s · Warm Tone LUT',
    year: '2025',
    src: MEDIA_ASSETS.travelCoast,
  },
  {
    id: 'photo-08',
    slot: 'PHOTO-08',
    category: 'event',
    aspect: 'aspect-[16/10]',
    title: 'Dubai Dusk Horizon',
    caption: 'Atmospheric evening skyline backdrop for commercial event recaps.',
    location: 'Downtown Dubai',
    cameraSpec: '24mm · Low-Light Capture',
    year: '2026',
    src: MEDIA_ASSETS.heroDubaiDusk,
  },
  {
    id: 'photo-09',
    slot: 'PHOTO-09',
    category: 'portrait',
    aspect: 'aspect-[3/4]',
    title: 'Garden Steps Editorial',
    caption: 'Full-length casual lifestyle portrait styled for creator branding.',
    location: 'Outdoor Location',
    cameraSpec: 'Mobile Telephoto · Natural Daylight',
    year: '2026',
    src: MEDIA_ASSETS.creatorHeroCasual,
    objectPosition: 'top',
  },
];

export const VIDEOS: VideoItem[] = [
  {
    id: 'video-01',
    slot: 'VIDEO-FEATURED-01',
    category: 'reels',
    duration: '01:45',
    title: '17_.shades — Short-Form Creator Showreel',
    desc: 'High-retention vertical Reels, beat-sync cuts, smooth transitions, and colour grading crafted across weddings, automotive, and commercial shoots.',
    location: 'Dubai & Kerala',
    client: '@17_.shades Portfolio',
    specs: '9:16 & 16:9 · CapCut & VN · Beat-Sync Cut',
    thumb: MEDIA_ASSETS.showreelThumb,
    embedUrl: '',
    externalUrl: CREATOR_PROFILE.instagramUrl,
    featured: true,
  },
  {
    id: 'video-02',
    slot: 'VIDEO-02',
    category: 'automotive',
    duration: '00:42',
    title: 'Volkswagen Polo TDI — Motion Reel',
    desc: 'Dynamic rolling and low-angle automotive showcase with rhythmic beat-sync pacing and moody colour grading.',
    location: 'Kerala & UAE',
    client: 'Automotive Showcase Series',
    specs: '9:16 Vertical · 60fps · CapCut Beat-Sync',
    thumb: MEDIA_ASSETS.heroDubaiDusk,
    embedUrl: '',
    externalUrl: CREATOR_PROFILE.instagramUrl,
  },
  {
    id: 'video-03',
    slot: 'VIDEO-03',
    category: 'automotive',
    duration: '00:35',
    title: 'Hero Splendor — Rhythmic Edit',
    desc: 'Hook-first short-form motorcycle reel combining speed ramps, engine-beat transitions, and punchy captions.',
    location: 'Kerala, India',
    client: 'Two-Wheeler Feature Reel',
    specs: '9:16 Vertical · VN Video Editor · 60fps',
    thumb: MEDIA_ASSETS.streetAlFahidi,
    embedUrl: '',
    externalUrl: CREATOR_PROFILE.instagramUrl,
  },
  {
    id: 'video-04',
    slot: 'VIDEO-04',
    category: 'events',
    duration: '01:30',
    title: 'Wedding & Celebration Highlight Reel',
    desc: 'Emotional mobile storytelling capturing candid wedding moments, warm skin tones, and seamless audio transitions.',
    location: 'Kerala & Dubai',
    client: 'Private Wedding Commission',
    specs: 'Vertical & Widescreen · VN Color Grade',
    thumb: MEDIA_ASSETS.creatorAboutCasual,
    objectPosition: 'top',
    embedUrl: '',
    externalUrl: CREATOR_PROFILE.instagramUrl,
  },
  {
    id: 'video-05',
    slot: 'VIDEO-05',
    category: 'brand',
    duration: '00:50',
    title: 'Product & Brand Promo — Reels Cut',
    desc: 'Commercial brand promotion designed for Instagram Reels and YouTube Shorts with custom cover art and hook pacing.',
    location: 'Dubai, UAE',
    client: 'Commercial Brand Client',
    specs: '9:16 Vertical · CapCut & PicsArt Cover',
    thumb: MEDIA_ASSETS.productFragrance,
    embedUrl: '',
    externalUrl: CREATOR_PROFILE.instagramUrl,
  },
  {
    id: 'video-06',
    slot: 'VIDEO-06',
    category: 'travel',
    duration: '01:15',
    title: 'Dunes & Horizon — Travel Vignette',
    desc: 'Atmospheric desert and coastal motion sequence graded for natural warmth and crisp highlight retention.',
    location: 'Dubai, UAE',
    client: 'Travel & Lifestyle Series',
    specs: '4K Mobile · CapCut & Lightroom Presets',
    thumb: MEDIA_ASSETS.desertDunes,
    embedUrl: '',
    externalUrl: CREATOR_PROFILE.instagramUrl,
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'project-01',
    slug: 'automotive-motion-series',
    slot: 'PROJECT-01',
    category: 'Automotive Reels',
    title: 'Volkswagen Polo TDI & Hero Splendor Reels',
    role: 'Mobile Videographer & Short-Form Editor',
    client: 'Automotive Showcase (@17_.shades)',
    location: 'Kerala & Dubai',
    year: '2025',
    desc: 'Dynamic automotive showcase reels featuring the Volkswagen Polo TDI and Hero Splendor—built around low-angle motion shots and beat-synced edits.',
    challenge:
      'Deliver crisp motion stability and high-impact visual hooks in the first two seconds using agile mobile gear on open roads.',
    approach:
      'Combined sweeping rolling shots with whip-pan match cuts, speed ramps in VN Video Editor, and punchy beat-sync transitions in CapCut.',
    deliverables: [
      'Polo TDI Hero Reel',
      'Hero Splendor Motion Cut',
      'YouTube Shorts Versions',
      'Retouched Cover Art',
    ],
    cover: MEDIA_ASSETS.heroDubaiDusk,
    galleryImgs: [
      {
        src: MEDIA_ASSETS.heroDubaiDusk,
        caption: 'Frame 01 — Twilight motion pacing & headlight contrast.',
      },
      {
        src: MEDIA_ASSETS.desertDunes,
        caption: 'Frame 02 — Open road horizon tracking sequence.',
      },
      {
        src: MEDIA_ASSETS.streetAlFahidi,
        caption: 'Frame 03 — Tight architectural pass-by transition.',
      },
    ],
  },
  {
    id: 'project-02',
    slug: 'brand-promotion-short-form',
    slot: 'PROJECT-02',
    category: 'Brand Storytelling',
    title: 'Commercial & Product Promo Campaign',
    role: 'Content Creator, Editor & Retoucher',
    client: 'Retail & Commercial Brands',
    location: 'Dubai, UAE',
    year: '2026',
    desc: 'Multi-platform short-form video and retouched product photography crafted to boost social reach, page engagement, and customer conversions.',
    challenge:
      'Turn everyday product showcases into scroll-stopping Instagram Reels and YouTube Shorts while keeping brand clarity front and center.',
    approach:
      'Applied hook-first pacing, kinetic captions, clean colour grading in VN/CapCut, and thumbnail finishing in Adobe Lightroom, Hypic, and PicsArt.',
    deliverables: [
      'Instagram Reels Series',
      'YouTube Shorts Cutdowns',
      'Custom Thumbnails & Covers',
      'Product Retouching',
    ],
    cover: MEDIA_ASSETS.productFragrance,
    galleryImgs: [
      {
        src: MEDIA_ASSETS.productFragrance,
        caption: 'Frame 01 — Clean product hero still & cover frame.',
      },
      {
        src: MEDIA_ASSETS.lifestyleCoffee,
        caption: 'Frame 02 — Lifestyle usage shot for social carousel.',
      },
      {
        src: MEDIA_ASSETS.creatorMobileStudio,
        caption: 'Frame 03 — Mobile creator cover cutout & thumbnail styling.',
        objectPosition: 'top',
      },
    ],
  },
  {
    id: 'project-03',
    slug: 'weddings-and-events-storytelling',
    slot: 'PROJECT-03',
    category: 'Weddings & Events',
    title: 'Weddings, Portraits & Event Highlights',
    role: 'Mobile Videographer & Photo Retoucher',
    client: 'Private & Event Commissions',
    location: 'Kerala & UAE',
    year: '2025',
    desc: 'Candid wedding highlight reels and portrait coverage blending authentic emotion, warm natural light, and fast same-week social delivery.',
    challenge:
      'Capture fleeting emotional reactions across crowded venues while maintaining steady framing and cohesive skin tones.',
    approach:
      'Coordinated closely with event schedules on-site, shooting nimble vertical sequences paired with Lightroom & Hypic portrait retouching.',
    deliverables: [
      'Vertical Wedding Highlight Reels',
      'Event Recap Shorts',
      'Retouched Portrait Set',
    ],
    cover: MEDIA_ASSETS.creatorAboutCasual,
    coverPosition: 'top',
    galleryImgs: [
      {
        src: MEDIA_ASSETS.creatorAboutCasual,
        caption: 'Frame 01 — Outdoor daylight candid portrait framing.',
        objectPosition: 'top',
      },
      {
        src: MEDIA_ASSETS.creatorHeroCasual,
        caption: 'Frame 02 — Full-length lifestyle portrait grading.',
        objectPosition: 'top',
      },
      {
        src: MEDIA_ASSETS.travelCoast,
        caption: 'Frame 03 — Evening twilight storytelling frame.',
      },
    ],
  },
];

export const CREATIVE_DISCIPLINES: string[] = [
  'Mobile Videography & Photography',
  'Instagram Reels & YouTube Shorts',
  'Short-Form Vertical Video Editing',
  'Beat-Sync Cuts & Smooth Transitions',
  'Colour Grading & Hook-First Pacing',
  'Captions, Thumbnails & Covers',
  'Weddings & Events Coverage',
  'Automotive Showcase Reels',
  'Portrait & Lifestyle Shoots',
  'Product & Brand Promotions',
  'Content Planning & Page Management',
  'Client Communication & On-Site Coordination',
];

export const SOFTWARE_TOOLS: SoftwareTool[] = [
  { name: 'CapCut', specialty: 'Beat-Sync, Captions & Reels', proficiency: '96%' },
  { name: 'VN Video Editor', specialty: 'Transitions & Color Grading', proficiency: '94%' },
  { name: 'Adobe Lightroom', specialty: 'Photo Retouching & Tone', proficiency: '90%' },
  { name: 'Hypic', specialty: 'Portrait & Skin Retouching', proficiency: '88%' },
  { name: 'PicsArt', specialty: 'Thumbnails & Cover Art', proficiency: '88%' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-01',
    period: '2022 – Present',
    type: 'Freelance · 4 Years',
    role: 'Freelance Mobile Video Content Creator & Editor',
    organization: 'Self-Employed · Kerala, India & Dubai, UAE',
    summary:
      'Planned, shot, and edited high-retention Instagram Reels, YouTube Shorts, and promotional videos for weddings, events, automotive showcases (Volkswagen Polo TDI, Hero Splendor), and commercial clients using CapCut, VN, Lightroom, Hypic, and PicsArt.',
  },
  {
    id: 'exp-02',
    period: '2022 – 2024',
    type: 'Sales & Marketing',
    role: 'Sales & Marketing Representative',
    organization: 'Milma (Kerala Co-operative Milk Marketing Federation) · Kerala, India',
    summary:
      'Handled product promotion and retail orders, consistently met sales targets, and developed strong client communication and relationship management skills.',
  },
  {
    id: 'exp-03',
    period: '2018 – 2020',
    type: 'Retail Operations',
    role: 'Sales Associate',
    organization: 'Retail Sales · Kerala, India',
    summary:
      'Presented products directly to customers, arranged retail displays, and managed daily billing and inventory coordination.',
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'edu-01',
    title: 'Higher Secondary (Plus Two — Humanities)',
    institution: 'KAHHS School, Kottopadam, Kerala',
    year: '2018',
  },
  {
    id: 'edu-02',
    title: `Instagram Visual Portfolio (${CREATOR_PROFILE.instagramHandle})`,
    institution: 'Wedding, Portrait, Automotive & Commercial Reels',
    year: '2022 – Present',
    href: CREATOR_PROFILE.instagramUrl,
  },
];

export const RECOGNITION_ITEMS: string[] = [
  'Visit Visa — Available to Join Immediately in Dubai, UAE',
  'Valid Indian Driving License (Two-Wheeler & Four-Wheeler)',
  'Languages: Malayalam (Native), English (Conversational), Tamil & Arabic (Basic)',
];

export const ARCHIVE_ITEMS: ArchiveEntry[] = [
  ...PHOTOS.map((photo, idx) => ({
    id: photo.id,
    type: 'photo' as const,
    category: photo.category,
    title: photo.title,
    subtitle: photo.caption,
    location: photo.location,
    year: photo.year,
    src: photo.src,
    objectPosition: photo.objectPosition,
    refIndex: idx,
  })),
  ...VIDEOS.map((video, idx) => ({
    id: video.id,
    type: 'video' as const,
    category: video.category,
    title: video.title,
    subtitle: video.desc,
    location: video.location,
    year: '2026',
    src: video.thumb,
    objectPosition: video.objectPosition,
    refIndex: idx,
  })),
  ...PROJECTS.map((project) => ({
    id: project.id,
    type: 'project' as const,
    category: project.category,
    title: project.title,
    subtitle: project.desc,
    location: project.location,
    year: project.year,
    src: project.cover,
    objectPosition: project.coverPosition,
    projectSlug: project.slug,
  })),
];
