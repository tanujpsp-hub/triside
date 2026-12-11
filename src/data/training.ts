import { SITE_CONFIG } from './siteConfig';

export type PricingType = 'FREE' | 'PAID';

export interface TrainingCategory {
  id: string;
  index: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
}

export interface TrainingCourse {
  id: string;
  categoryId: string;
  title: string;
  overview: string;
  whatYouWillLearn: string[];
  practicalActivities: string[];
  /** Editable field — update per batch without changing layout */
  duration: string;
  eligibility: string;
  mode: string;
  /** Editable FREE or PAID status */
  pricingType: PricingType;
  /** Editable fee note — never hardcodes invented prices */
  feeNote: string;
}

export const TRAINING_CATEGORIES: TrainingCategory[] = [
  {
    id: 'robotics-technology',
    index: '01',
    name: 'Robotics & Technology',
    shortName: 'Robotics & Tech',
    description:
      'Hands-on hardware literacy, STEM exploration, sensors, automation concepts, and guided practical builds.',
    image: SITE_CONFIG.images.robotics,
  },
  {
    id: 'personality-communication',
    index: '02',
    name: 'Personality & Communication',
    shortName: 'Communication',
    description:
      'Confidence, spoken fluency, structured public speaking, workplace etiquette, and interview readiness.',
    image: SITE_CONFIG.images.communication,
  },
  {
    id: 'basic-computer-literacy',
    index: '03',
    name: 'Basic Computer & Digital Literacy',
    shortName: 'Digital Literacy',
    description:
      'Foundational computer confidence covering everyday software, file organization, safe internet usage, and productivity.',
    image: SITE_CONFIG.images.computerLiteracy,
  },
  {
    id: 'creative-design-video',
    index: '04',
    name: 'Creative Design & Video Editing',
    shortName: 'Design & Video',
    description:
      'Practical visual communication using Canva, graphic layout principles, CapCut video editing, and reel production.',
    image: SITE_CONFIG.images.creativeStudio,
  },
  {
    id: 'ai-digital-skills',
    index: '05',
    name: 'AI & Digital Skills',
    shortName: 'AI & Digital',
    description:
      'Everyday AI productivity tools, assisted content workflows, digital website building, and online business skills.',
    image: SITE_CONFIG.images.aiTools,
  },
];

const DEFAULT_DURATION = 'Flexible / Announced per batch';
const DEFAULT_FEE_NOTE_PAID = 'Fee details shared upon registration enquiry';
const DEFAULT_FEE_NOTE_FREE = 'No course fee · Registration required';

export const TRAINING_COURSES: TrainingCourse[] = [
  // CATEGORY 1: ROBOTICS & TECHNOLOGY
  {
    id: 'robotics-fundamentals',
    categoryId: 'robotics-technology',
    title: 'Robotics Fundamentals',
    overview:
      'A beginner-friendly introduction to how robots sense, think, and move, combining simple electronics with guided hands-on exercises.',
    whatYouWillLearn: [
      'Core components of a robotic system: controllers, actuators, and power',
      'Basic circuit connections and safe breadboard handling',
      'Logical flow behind simple automated movement',
    ],
    practicalActivities: [
      'Identify and test basic electronic components in a guided kit',
      'Wire a starter LED and motor control circuit',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'School students, college learners, and beginners interested in technology.',
    mode: 'Offline / Hybrid Workshop',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'stem-activities',
    categoryId: 'robotics-technology',
    title: 'STEM Activities',
    overview:
      'Activity-driven Science, Technology, Engineering, and Mathematics modules designed to strengthen analytical curiosity and teamwork.',
    whatYouWillLearn: [
      'Applying scientific principles through simple mechanical and logical models',
      'Structured problem-solving and design thinking steps',
      'Collaborative team experimentation and observation logging',
    ],
    practicalActivities: [
      'Build and test small structural or mechanical challenge prototypes',
      'Document experiment outcomes and present team findings',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students from school and early undergraduate levels.',
    mode: 'Offline / Campus Workshop',
    pricingType: 'FREE',
    feeNote: DEFAULT_FEE_NOTE_FREE,
  },
  {
    id: 'sensors-automation',
    categoryId: 'robotics-technology',
    title: 'Sensors & Automation',
    overview:
      'Explore how ultrasonic, infrared, light, and temperature sensors enable everyday automated devices and smart environments.',
    whatYouWillLearn: [
      'Working principles of common digital and analog sensors',
      'Reading sensor signals and triggering automated responses',
      'Real-world automation examples in homes, campuses, and industry',
    ],
    practicalActivities: [
      'Assemble an obstacle-detection or light-responsive sensor module',
      'Calibrate sensor thresholds and test reliability',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Learners with basic interest in electronics, robotics, or engineering.',
    mode: 'Offline / Hybrid Lab',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'practical-robotics-projects',
    categoryId: 'robotics-technology',
    title: 'Practical Robotics Projects',
    overview:
      'A project-focused lab where learners move from concept sketching to assembling, troubleshooting, and demonstrating a working prototype.',
    whatYouWillLearn: [
      'Planning a project bill of materials and assembly workflow',
      'Integrating sensors, chassis, and control logic cleanly',
      'Debugging wiring, power, and movement issues step by step',
    ],
    practicalActivities: [
      'Assemble and test a complete mini rover or automated mechanism',
      'Deliver a live working demonstration and brief technical summary',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students who have basic robotics familiarity or completed Robotics Fundamentals.',
    mode: 'Offline / Hybrid Project Lab',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },

  // CATEGORY 2: PERSONALITY & COMMUNICATION
  {
    id: 'soft-skills',
    categoryId: 'personality-communication',
    title: 'Soft Skills',
    overview:
      'Essential workplace habits covering collaboration, time management, adaptability, and constructive professional conduct.',
    whatYouWillLearn: [
      'Teamwork dynamics, accountability, and professional etiquette',
      'Time prioritization and practical goal organization',
      'Handling feedback calmly and resolving workplace misunderstandings',
    ],
    practicalActivities: [
      'Group problem-solving roleplays and scenario discussions',
      'Personal weekly productivity and habit reflection exercise',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'College students, freshers, and early-career professionals.',
    mode: 'Online / Offline / Hybrid',
    pricingType: 'FREE',
    feeNote: DEFAULT_FEE_NOTE_FREE,
  },
  {
    id: 'spoken-english',
    categoryId: 'personality-communication',
    title: 'Spoken English',
    overview:
      'Practical conversational English practice focused on clarity, everyday vocabulary, pronunciation comfort, and overcoming hesitation.',
    whatYouWillLearn: [
      'Clear sentence framing for academic, social, and workplace settings',
      'Common grammar habits that improve spoken clarity',
      'Active listening and structured everyday conversation flow',
    ],
    practicalActivities: [
      'Daily guided speaking circles and pair dialogues',
      'Short real-life situational conversations with constructive feedback',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Learners of all backgrounds seeking confident spoken English fluency.',
    mode: 'Online / Offline',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'public-speaking',
    categoryId: 'personality-communication',
    title: 'Public Speaking',
    overview:
      'Learn how to structure speeches, command attention calmly, use effective body language, and speak persuasively in front of audiences.',
    whatYouWillLearn: [
      'Organizing speeches with clear openings, key points, and memorable closings',
      'Voice modulation, pacing, posture, and eye contact techniques',
      'Practical methods to reduce stage anxiety',
    ],
    practicalActivities: [
      'Deliver 2-minute impromptu talks and a structured 5-minute presentation',
      'Peer and mentor feedback review on clarity and stage presence',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students, club leaders, and young professionals.',
    mode: 'Online / Offline / Campus',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'interview-preparation',
    categoryId: 'personality-communication',
    title: 'Interview Preparation',
    overview:
      'Structured preparation for internship and fresher interviews, including resume articulation, self-introduction, and common HR questions.',
    whatYouWillLearn: [
      'Presenting academic projects, strengths, and career goals authentically',
      'Answering behavioral and situational questions clearly',
      'Online and in-person interview etiquette and follow-up practices',
    ],
    practicalActivities: [
      'Resume review clinic and self-introduction refinement',
      'One-on-one mock interview practice with individualized pointers',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Final-year students, fresh graduates, and internship applicants.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'personality-development',
    categoryId: 'personality-communication',
    title: 'Personality Development',
    overview:
      'Holistic personal growth focusing on self-awareness, positive body language, emotional balance, and confident self-presentation.',
    whatYouWillLearn: [
      'Building self-confidence through disciplined daily habits',
      'Non-verbal communication, grooming awareness, and first impressions',
      'Developing a growth mindset and respectful interpersonal boundaries',
    ],
    practicalActivities: [
      'Guided self-assessment and personal development action sheet',
      'Interactive group discussions and confidence-building exercises',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students, freshers, and individuals aiming for all-round personal growth.',
    mode: 'Online / Offline',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'communication-skills',
    categoryId: 'personality-communication',
    title: 'Communication Skills',
    overview:
      'Master clear verbal, non-verbal, and written communication for academic presentations, emails, and professional teamwork.',
    whatYouWillLearn: [
      'Writing crisp, courteous emails and formal messages',
      'Active listening and asking clear clarifying questions',
      'Adapting tone and structure for peers, mentors, and clients',
    ],
    practicalActivities: [
      'Draft real-world formal emails and project update messages',
      'Participate in structured team communication simulations',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Open to all students and young professionals.',
    mode: 'Online / Offline',
    pricingType: 'FREE',
    feeNote: DEFAULT_FEE_NOTE_FREE,
  },

  // CATEGORY 3: BASIC COMPUTER & DIGITAL LITERACY
  {
    id: 'computer-fundamentals',
    categoryId: 'basic-computer-literacy',
    title: 'Computer Fundamentals',
    overview:
      'Step-by-step introduction to computers, operating systems, hardware essentials, typing comfort, and everyday digital confidence.',
    whatYouWillLearn: [
      'Understanding computer parts, input/output devices, and system settings',
      'Keyboard shortcuts, mouse control, and navigating desktop environments',
      'Basic system hygiene, updates, and safe device usage',
    ],
    practicalActivities: [
      'Hands-on desktop navigation and system utility practice',
      'Guided typing accuracy and everyday settings checklist',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Complete beginners, students, and learners starting their digital journey.',
    mode: 'Offline / Online Guided',
    pricingType: 'FREE',
    feeNote: DEFAULT_FEE_NOTE_FREE,
  },
  {
    id: 'ms-word',
    categoryId: 'basic-computer-literacy',
    title: 'MS Word',
    overview:
      'Create clean, professionally formatted documents, applications, resumes, and academic reports using Microsoft Word.',
    whatYouWillLearn: [
      'Document formatting, headings, alignment, tables, and page layouts',
      'Inserting headers, footers, page numbers, and clean visual elements',
      'Exporting print-ready PDFs and proofreading documents',
    ],
    practicalActivities: [
      'Format a structured academic assignment and a clean one-page resume',
      'Design a formal letter and multi-column notice sheet',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Beginners, students, and job seekers.',
    mode: 'Online / Offline',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'ms-paint',
    categoryId: 'basic-computer-literacy',
    title: 'MS Paint',
    overview:
      'Develop mouse precision, basic digital drawing, image cropping, annotations, and visual creativity through MS Paint.',
    whatYouWillLearn: [
      'Drawing tools, shapes, color palettes, and selection controls',
      'Resizing, cropping, and adding clear labels to images',
      'Saving visual files in the right formats for assignments',
    ],
    practicalActivities: [
      'Create neat geometric diagrams and annotated visual explanations',
      'Edit and resize screenshots cleanly for study notes',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'School learners and first-time computer users.',
    mode: 'Offline / Online',
    pricingType: 'FREE',
    feeNote: DEFAULT_FEE_NOTE_FREE,
  },
  {
    id: 'file-folder-management',
    categoryId: 'basic-computer-literacy',
    title: 'File & Folder Management',
    overview:
      'Keep academic notes, certificates, and work files organized, backed up, and easy to retrieve across devices and cloud folders.',
    whatYouWillLearn: [
      'Creating logical folder hierarchies and clear file naming conventions',
      'Copying, moving, compressing (ZIP), and searching files efficiently',
      'Organizing personal backups on USB drives and cloud storage',
    ],
    practicalActivities: [
      'Build a clean semester/career folder system from scratch',
      'Practice archiving, renaming, and safely sharing compressed folders',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students and beginners wanting clutter-free digital workflows.',
    mode: 'Online / Offline',
    pricingType: 'FREE',
    feeNote: DEFAULT_FEE_NOTE_FREE,
  },
  {
    id: 'internet-basics',
    categoryId: 'basic-computer-literacy',
    title: 'Internet Basics',
    overview:
      'Navigate web browsers, online search, email etiquette, online forms, and digital safety practices with confidence.',
    whatYouWillLearn: [
      'Smart searching, bookmarking, and verifying trustworthy websites',
      'Managing email accounts, attachments, and online application forms',
      'Recognizing phishing scams, password hygiene, and privacy basics',
    ],
    practicalActivities: [
      'Set up structured browser bookmarks and send a formatted email with attachment',
      'Complete a safe-browsing and scam-identification checklist',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Beginners, students, and community learners.',
    mode: 'Online / Offline',
    pricingType: 'FREE',
    feeNote: DEFAULT_FEE_NOTE_FREE,
  },
  {
    id: 'digital-productivity',
    categoryId: 'basic-computer-literacy',
    title: 'Digital Productivity',
    overview:
      'Combine cloud documents, spreadsheets, digital calendars, and note-taking apps to study and work more systematically.',
    whatYouWillLearn: [
      'Collaborative cloud docs, forms, and shared drive permissions',
      'Basic spreadsheets for schedules, budgets, and tracking tasks',
      'Managing deadlines using digital calendars and task lists',
    ],
    practicalActivities: [
      'Create a personal study and project tracker using cloud tools',
      'Collaborate on a shared document and online feedback form',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'College students, freshers, and working learners.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },

  // CATEGORY 4: CREATIVE DESIGN & VIDEO EDITING
  {
    id: 'canva-training',
    categoryId: 'creative-design-video',
    title: 'Canva Training',
    overview:
      'Learn how to create clean posters, presentations, resumes, certificates, and social media graphics efficiently in Canva.',
    whatYouWillLearn: [
      'Navigating Canva workspaces, grids, frames, and typography tools',
      'Customizing templates thoughtfully without looking generic',
      'Exporting high-resolution print and web-ready graphics',
    ],
    practicalActivities: [
      'Design an event flyer, a slide presentation, and a social post series',
      'Build a reusable personal brand kit with consistent colors and fonts',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students, educators, small business owners, and aspiring creators.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'graphic-design',
    categoryId: 'creative-design-video',
    title: 'Graphic Design',
    overview:
      'Foundational visual design training covering layout balance, color theory, typography hierarchy, and real-world design briefs.',
    whatYouWillLearn: [
      'Core design principles: contrast, alignment, spacing, and hierarchy',
      'Choosing readable font pairings and harmonious color palettes',
      'Translating client or campus briefs into clean visual layouts',
    ],
    practicalActivities: [
      'Complete a poster redesign challenge applying layout grids',
      'Create a 3-piece mini identity set for a sample organization',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Creative beginners, students, and aspiring digital designers.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'social-media-creatives',
    categoryId: 'creative-design-video',
    title: 'Social Media Creatives',
    overview:
      'Design scroll-stopping yet clean carousels, announcements, thumbnails, and stories optimized for mobile screens.',
    whatYouWillLearn: [
      'Platform-specific aspect ratios for Instagram, YouTube, and LinkedIn',
      'Structuring multi-slide educational carousels for readability',
      'Maintaining visual consistency across weekly content batches',
    ],
    practicalActivities: [
      'Design a 6-slide educational carousel and matching story graphic',
      'Create a clean YouTube thumbnail with strong visual contrast',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students, social media learners, and content creators.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'capcut-video-editing',
    categoryId: 'creative-design-video',
    title: 'CapCut Video Editing',
    overview:
      'Hands-on mobile and desktop editing using CapCut to cut clips cleanly, add subtitles, sync audio, and export sharp videos.',
    whatYouWillLearn: [
      'Timeline editing, trimming, transitions, and speed adjustments',
      'Adding clean captions, lower-thirds, and balanced background music',
      'Color balance and export settings for crisp mobile playback',
    ],
    practicalActivities: [
      'Edit a 60-second educational explainer clip with synchronized captions',
      'Produce a clean event highlight montage from raw video footage',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Beginners and students with a smartphone or laptop.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'reel-creation',
    categoryId: 'creative-design-video',
    title: 'Reel Creation',
    overview:
      'Plan, shoot, and edit engaging vertical short-form videos for educational storytelling, campus events, and digital brands.',
    whatYouWillLearn: [
      'Scripting concise hooks, clear mid-sections, and strong closings',
      'Smartphone framing, natural lighting, and clear audio recording tips',
      'Pacing cuts and on-screen text for vertical 9:16 viewing',
    ],
    practicalActivities: [
      'Script, record, and edit a 30–45 second informative vertical reel',
      'Review pacing and visual clarity in a guided critique session',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students, young creators, and aspiring digital marketers.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'video-editing-fundamentals',
    categoryId: 'creative-design-video',
    title: 'Video Editing Fundamentals',
    overview:
      'Core storytelling and post-production concepts that apply across any editing tool—from assembly cuts to sound clarity.',
    whatYouWillLearn: [
      'Storyboarding, shot sequencing, and visual continuity basics',
      'Audio cleanup, voice-over levels, and pacing fundamentals',
      'Organizing footage, project backups, and export formats',
    ],
    practicalActivities: [
      'Assemble a structured mini-documentary or interview edit from sample clips',
      'Balance spoken dialogue with subtle background sound cleanly',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Open to beginners interested in video production and digital media.',
    mode: 'Online / Hybrid',
    pricingType: 'FREE',
    feeNote: DEFAULT_FEE_NOTE_FREE,
  },

  // CATEGORY 5: AI & DIGITAL SKILLS
  {
    id: 'ai-tools-beginners',
    categoryId: 'ai-digital-skills',
    title: 'AI Tools for Beginners',
    overview:
      'A clear, practical introduction to modern AI tools—how they work, how to write effective prompts, and how to verify outputs.',
    whatYouWillLearn: [
      'Understanding what everyday AI assistants can and cannot do reliably',
      'Writing clear, context-rich prompts for study and career tasks',
      'Fact-checking, privacy awareness, and ethical usage habits',
    ],
    practicalActivities: [
      'Solve five real study and planning tasks using structured prompts',
      'Compare raw vs. refined prompts and document best practices',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students, freshers, and professionals from any non-technical or technical stream.',
    mode: 'Online / Hybrid',
    pricingType: 'FREE',
    feeNote: DEFAULT_FEE_NOTE_FREE,
  },
  {
    id: 'ai-assisted-content',
    categoryId: 'ai-digital-skills',
    title: 'AI-Assisted Content Creation',
    overview:
      'Use AI thoughtfully as a brainstorming and drafting partner for blogs, presentations, scripts, and social copy while preserving your own voice.',
    whatYouWillLearn: [
      'Structuring content briefs and outlines with AI assistance',
      'Editing and humanizing drafts for accuracy, clarity, and originality',
      'Creating cohesive visual and script ideas for digital platforms',
    ],
    practicalActivities: [
      'Produce an edited article, slide deck outline, and social caption set',
      'Perform an editorial fact-check and tone refinement pass',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Students, writers, marketers, and aspiring content creators.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'ai-productivity-tools',
    categoryId: 'ai-digital-skills',
    title: 'AI Productivity Tools',
    overview:
      'Speed up everyday academic, administrative, and workplace workflows using AI-powered notes, summaries, and spreadsheet helpers.',
    whatYouWillLearn: [
      'Summarizing long study materials and meeting notes accurately',
      'Using AI to help draft formulas, checklists, and structured plans',
      'Building repeatable personal productivity routines',
    ],
    practicalActivities: [
      'Turn a raw project brief into an organized task timeline and presentation outline',
      'Create a personal toolkit of reusable workflow prompts',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'College students, freshers, and working professionals.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'digital-website-building',
    categoryId: 'ai-digital-skills',
    title: 'Digital Website Building',
    overview:
      'Learn step-by-step how to plan, design, and publish clean, responsive websites for portfolios, student clubs, or local businesses.',
    whatYouWillLearn: [
      'Mapping website sections, navigation menus, and clear user journeys',
      'Using modern website creation tools and responsive layouts',
      'Connecting enquiry forms, basic SEO titles, and mobile testing',
    ],
    practicalActivities: [
      'Build and preview a multi-section personal or service website',
      'Test layout readability across mobile and desktop screen sizes',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'Beginners, students, and entrepreneurs; no prior coding required.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
  {
    id: 'digital-business-development',
    categoryId: 'ai-digital-skills',
    title: 'Digital Business Development',
    overview:
      'Understand how small ventures and digital service providers identify opportunities, build online credibility, and connect with clients.',
    whatYouWillLearn: [
      'Defining clear digital service offerings and customer value',
      'Using online profiles, portfolios, and ethical outreach channels',
      'Structuring enquiries, proposals, and client follow-up systems',
    ],
    practicalActivities: [
      'Create a one-page digital service profile and client outreach plan',
      'Draft a structured proposal template for a sample small business need',
    ],
    duration: DEFAULT_DURATION,
    eligibility: 'College students, aspiring freelancers, and early-stage entrepreneurs.',
    mode: 'Online / Hybrid',
    pricingType: 'PAID',
    feeNote: DEFAULT_FEE_NOTE_PAID,
  },
];

export function getCoursesByCategory(categoryId: string): TrainingCourse[] {
  return TRAINING_COURSES.filter((course) => course.categoryId === categoryId);
}
