import { SITE_CONFIG } from './siteConfig';

export type GalleryCategory =
  | 'Training Sessions'
  | 'Robotics Activities'
  | 'Student Projects'
  | 'Workshops & Events'
  | 'Certificate Distribution'
  | 'Internship Activities'
  | 'Student Achievements';

export type VideoPlatform = 'YouTube' | 'Instagram' | 'Facebook';

export interface GalleryItem {
  id: string;
  type: 'photo' | 'video';
  title: string;
  category: GalleryCategory;
  caption: string;
  image: string;
  /** Clearly marks sample preview visuals until real TRiSIDE photography is uploaded */
  isSamplePlaceholder: boolean;
  platform?: VideoPlatform;
  videoUrl?: string;
}

export interface TestimonialVideoSlot {
  id: string;
  /** Replace with actual student name once official consent & video URL are added */
  studentName: string;
  programCompleted: string;
  platform: VideoPlatform;
  /** Replace with official TRiSIDE YouTube, Instagram, or Facebook video URL */
  videoUrl: string;
  thumbnail: string;
  status: 'upcoming' | 'published';
  note: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Training Sessions',
  'Robotics Activities',
  'Student Projects',
  'Workshops & Events',
  'Certificate Distribution',
  'Internship Activities',
  'Student Achievements',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    type: 'photo',
    title: 'Digital Literacy & Practical Computer Lab',
    category: 'Training Sessions',
    caption:
      'Replaceable preview photograph illustrating interactive small-group mentorship and hands-on computer exercises.',
    image: SITE_CONFIG.images.computerLiteracy,
    isSamplePlaceholder: true,
  },
  {
    id: 'gal-2',
    type: 'photo',
    title: 'Hands-On Robotics & Sensor Prototyping',
    category: 'Robotics Activities',
    caption:
      'Replaceable preview photograph depicting students wiring sensors and assembling a starter robotics rover.',
    image: SITE_CONFIG.images.robotics,
    isSamplePlaceholder: true,
  },
  {
    id: 'gal-3',
    type: 'photo',
    title: 'Public Speaking & Career Readiness Seminar',
    category: 'Workshops & Events',
    caption:
      'Replaceable preview photograph representing an interactive campus communication and personality development workshop.',
    image: SITE_CONFIG.images.communication,
    isSamplePlaceholder: true,
  },
  {
    id: 'gal-4',
    type: 'photo',
    title: 'Data Analytics & Dashboard Review Session',
    category: 'Internship Activities',
    caption:
      'Replaceable preview photograph highlighting internship learners reviewing spreadsheets, charts, and practical insights.',
    image: SITE_CONFIG.images.dataAnalytics,
    isSamplePlaceholder: true,
  },
  {
    id: 'gal-5',
    type: 'photo',
    title: 'Program Completion Certificate Ceremony',
    category: 'Certificate Distribution',
    caption:
      'Replaceable preview photograph representing learners receiving official TRiSIDE completion certificates.',
    image: SITE_CONFIG.images.certificate,
    isSamplePlaceholder: true,
  },
  {
    id: 'gal-6',
    type: 'photo',
    title: 'Responsive Website Build & Mobile Testing',
    category: 'Student Projects',
    caption:
      'Replaceable preview photograph illustrating students designing and testing live web layouts across devices.',
    image: SITE_CONFIG.images.webBuilder,
    isSamplePlaceholder: true,
  },
  {
    id: 'gal-7',
    type: 'photo',
    title: 'Learner Presentation & Strategy Milestone',
    category: 'Student Achievements',
    caption:
      'Replaceable preview photograph reserved for celebrating verified TRiSIDE learner milestones and project presentations.',
    image: SITE_CONFIG.images.businessSales,
    isSamplePlaceholder: true,
  },
  {
    id: 'gal-vid-1',
    type: 'video',
    title: 'Digital Marketing Campaign Workshop (Video Slot)',
    category: 'Workshops & Events',
    caption:
      'Placeholder video card ready for an official TRiSIDE YouTube session highlight link.',
    image: SITE_CONFIG.images.digitalMarketing,
    isSamplePlaceholder: true,
    platform: 'YouTube',
    videoUrl: 'https://www.youtube.com',
  },
  {
    id: 'gal-vid-2',
    type: 'video',
    title: 'Creative Design & Video Editing Reel (Video Slot)',
    category: 'Student Projects',
    caption:
      'Placeholder video card ready for an official TRiSIDE Instagram Reel link showcasing student design work.',
    image: SITE_CONFIG.images.creativeStudio,
    isSamplePlaceholder: true,
    platform: 'Instagram',
    videoUrl: 'https://www.instagram.com',
  },
  {
    id: 'gal-vid-3',
    type: 'video',
    title: 'AI Productivity Lab Showcase (Video Slot)',
    category: 'Internship Activities',
    caption:
      'Placeholder video card ready for an official TRiSIDE Facebook video link featuring learner AI workflows.',
    image: SITE_CONFIG.images.aiTools,
    isSamplePlaceholder: true,
    platform: 'Facebook',
    videoUrl: 'https://www.facebook.com',
  },
];

/**
 * TESTIMONIAL VIDEO SLOTS
 * Strictly zero fabricated student names, quotes, or ratings.
 * Add verified learner video entries here (or connect Google Sheets) as real videos are published.
 */
export const TESTIMONIAL_SLOTS: TestimonialVideoSlot[] = [
  {
    id: 'test-slot-1',
    studentName: 'Learner Video Story — Slot 01',
    programCompleted: 'Digital Website Builder Internship',
    platform: 'YouTube',
    videoUrl: 'https://www.youtube.com',
    thumbnail: SITE_CONFIG.images.creativeStudio,
    status: 'upcoming',
    note: 'Awaiting official TRiSIDE YouTube testimonial link. Update in src/data/media.ts once published.',
  },
  {
    id: 'test-slot-2',
    studentName: 'Learner Video Story — Slot 02',
    programCompleted: 'Personality & Communication Training',
    platform: 'Instagram',
    videoUrl: 'https://www.instagram.com',
    thumbnail: SITE_CONFIG.images.communication,
    status: 'upcoming',
    note: 'Awaiting official TRiSIDE Instagram Reel testimonial link. Update in src/data/media.ts once published.',
  },
  {
    id: 'test-slot-3',
    studentName: 'Learner Video Story — Slot 03',
    programCompleted: 'Robotics & Technology Workshop',
    platform: 'Facebook',
    videoUrl: 'https://www.facebook.com',
    thumbnail: SITE_CONFIG.images.robotics,
    status: 'upcoming',
    note: 'Awaiting official TRiSIDE Facebook learner video link. Update in src/data/media.ts once published.',
  },
];
