/**
 * Central Creator Profile Configuration
 * ---------------------------------------------------------------------------
 * Replace any field in this object (name, title, photos, bio, email, phone,
 * location, availability, social links, resume file path) to update the site.
 */
export const CREATOR_PROFILE = {
  brandName: 'Mohammed Favas',
  fullName: 'Mohammed Favas P',
  tagline: 'Mobile Video Content Creator | Short-Form Video Editor',
  headline: 'Capturing Stories. Creating Experiences.',
  heroIntro:
    'Creative Mobile Video Content Creator with 4 years of freelance experience shooting and editing short-form videos for Instagram Reels, YouTube Shorts, and brand promotions. Currently in Dubai and available to join immediately.',
  location: 'Al Qiyadah, Dubai, UAE',
  fullLocation: 'Al Qiyadah, Dubai, United Arab Emirates',
  availabilityLabel: 'Available Immediately',
  availabilityShort: 'Visit Visa · Immediate',
  availabilityNote:
    'Visit Visa — Available to Join Immediately in Dubai for full-time roles, brand shoots & freelance commissions.',
  nationality: 'Indian',
  focus: 'Reels, Video & Photo',
  email: 'favazfaiz001720@gmail.com',
  emailHref: 'mailto:favazfaiz001720@gmail.com',
  phone: '+971 56 223 8997',
  phoneHref: 'tel:+971562238997',
  whatsappUrl: 'https://wa.me/971562238997',
  instagramHandle: '@17_.shades',
  instagramUrl: 'https://instagram.com/17_.shades',
  youtubeUrl: '',
  resumePdfPath: '/Mohammed_Favas_Mobile_Video_Content_Creator.pdf',
  resumeFileName: 'Mohammed_Favas_Mobile_Video_Content_Creator.pdf',

  /** Replaceable personal photography slots */
  images: {
    heroCasual: '/images/favas-casual-outdoor.jpg',
    aboutCasual: '/images/favas-casual-bench.jpg',
    formalHeadshot: '/images/favas-formal.jpg',
    mobileCreatorCutout: '/images/favas-creator-mobile.jpg',
  },

  aboutHeadline: 'Behind Every Frame, There Is a Story.',
  aboutLead:
    "I'm Mohammed Favas P, a Mobile Video Content Creator and Short-Form Video Editor focused on hook-first pacing and authentic visual storytelling.",
  aboutStory: [
    'With 4 years of freelance experience across weddings, events, automotive showcase reels, portrait sessions, and commercial promotions, I craft high-retention vertical edits using beat-sync cuts, smooth transitions, and colour grading in CapCut and VN Video Editor.',
    'Beyond shooting and editing with Adobe Lightroom, Hypic, and PicsArt, my background in sales and marketing gives me a strong client-first workflow—translating briefs, schedules, and trend insights into engaging Reels, Shorts, and brand content.',
  ],
  languages: [
    'Malayalam (Native)',
    'English (Conversational)',
    'Tamil (Basic)',
    'Arabic (Basic)',
  ],
  additionalInfo: [
    'Visit Visa — Available to Join Immediately (Dubai, UAE)',
    'Valid Indian Driving License (Two-Wheeler & Four-Wheeler)',
    'Nationality: Indian · DOB: 17 July 2000',
  ],
  socials: [
    { label: 'Instagram (@17_.shades)', href: 'https://instagram.com/17_.shades' },
    { label: 'WhatsApp', href: 'https://wa.me/971562238997' },
    { label: 'Call (+971 56 223 8997)', href: 'tel:+971562238997' },
    { label: 'Email', href: 'mailto:favazfaiz001720@gmail.com' },
  ],
  copyrightYear: 2026,
} as const;
