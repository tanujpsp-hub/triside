import { SITE_CONFIG } from './siteConfig';

export interface InternshipItem {
  id: string;
  slug: string;
  title: string;
  domain: string;
  shortSummary: string;
  overview: string;
  skills: string[];
  assignments: string[];
  eligibility: string;
  /** Editable per batch — update when cohort schedules are finalized */
  duration: string;
  mode: string;
  certificateInfo: string;
  image: string;
  featured: boolean;
}

export const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'int-data-analytics',
    slug: 'data-analytics',
    title: 'Data Analytics',
    domain: 'Data & Insights',
    shortSummary:
      'Learn how to clean, organize, analyze, and visualize structured datasets to uncover practical insights and clear business reports.',
    overview:
      'The Data Analytics Internship introduces students and freshers to practical data handling, spreadsheet analysis, structured data cleaning, KPI tracking, and clear visual reporting. Learners work through guided datasets to transform raw tables into accurate, decision-ready summaries.',
    skills: [
      'Data cleaning, formatting, and spreadsheet formulas (Excel / Google Sheets)',
      'Pivot tables, sorting, filtering, and trend summarization',
      'Designing clear charts, summary dashboards, and visual reports',
      'Basic data storytelling and interpreting metrics accurately',
      'Documenting assumptions, insights, and structured analytical findings',
    ],
    assignments: [
      'Clean and standardize a raw multi-column dataset with documented checks',
      'Build an interactive summary sheet using formulas, pivot tables, and clear charts',
      'Prepare a concise one-page insight report answering practical business questions',
      'Present your dashboard walkthrough and key observations during final review',
    ],
    eligibility:
      'College students, fresh graduates, and analytical learners from commerce, science, management, arts, or engineering streams.',
    duration: 'Flexible / Announced per batch (Editable)',
    mode: 'Online / Hybrid (Mentor-Guided)',
    certificateInfo:
      'Official TRiSIDE Internship Completion Certificate issued upon completing assigned data projects and mentor evaluation, carrying a unique Registration Number and QR code.',
    image: SITE_CONFIG.images.dataAnalytics,
    featured: true,
  },
  {
    id: 'int-web-builder',
    slug: 'digital-website-builder',
    title: 'Digital Website Builder',
    domain: 'Web & Digital Product',
    shortSummary:
      'Plan, structure, and build responsive, mobile-friendly websites for real-world educational, personal, and small-business use cases.',
    overview:
      'The Digital Website Builder Internship introduces learners to practical website planning, clean visual layout principles, responsive design for mobile devices, and real deployment workflows. Participants move beyond theory by building complete, usable web pages with mentor feedback.',
    skills: [
      'Website architecture, page hierarchy, and user-friendly navigation',
      'Modern no-code / low-code and web builder workflows',
      'Mobile-first responsive design and Android layout testing',
      'Basic on-page structure, forms, and content organization',
      'Publishing, handover checklists, and portfolio presentation',
    ],
    assignments: [
      'Design and assemble a complete personal skill portfolio website',
      'Create a responsive multi-section landing page for a local service or initiative',
      'Configure enquiry forms, clean navigation menus, and mobile usability fixes',
      'Present a documented project walkthrough during the final review session',
    ],
    eligibility:
      'College students, freshers, and learners from any stream with basic computer and internet familiarity.',
    duration: 'Flexible / Announced per batch (Editable)',
    mode: 'Online / Hybrid (Guided Practical Sessions)',
    certificateInfo:
      'Internship Completion Certificate issued by TRiSIDE upon satisfactory completion of assigned practical tasks and review. Each certificate carries a unique Registration Number and QR code for verification.',
    image: SITE_CONFIG.images.webBuilder,
    featured: true,
  },
  {
    id: 'int-digital-marketing',
    slug: 'digital-marketing-social-media',
    title: 'Digital Marketing & Social Media',
    domain: 'Growth & Campaigns',
    shortSummary:
      'Learn structured content planning, social media storytelling, audience engagement, and campaign basics through hands-on brand exercises.',
    overview:
      'This internship gives learners practical exposure to how modern organizations communicate online. Interns practice drafting content calendars, writing clear captions, structuring promotional campaigns, and analyzing audience engagement responsibly.',
    skills: [
      'Social media channel strategy (Instagram, YouTube, LinkedIn, Facebook)',
      'Content calendar planning and campaign messaging fundamentals',
      'Audience research, copywriting, and call-to-action design',
      'Basic analytics reading and engagement performance review',
      'Ethical digital outreach and community management practices',
    ],
    assignments: [
      'Build a two-week structured social media content calendar for a sample campaign',
      'Draft campaign copy and visual briefs for educational or community outreach',
      'Conduct a structured audit of an existing digital presence with improvement suggestions',
      'Compile an end-of-internship campaign summary presentation',
    ],
    eligibility:
      'Undergraduate or postgraduate students, fresh graduates, and aspiring digital communicators from any discipline.',
    duration: 'Flexible / Announced per batch (Editable)',
    mode: 'Online / Hybrid (Mentor-Guided)',
    certificateInfo:
      'Verified TRiSIDE Internship Completion Certificate awarded after submitting required practical assignments and evaluation. Includes a Registration Number and QR code.',
    image: SITE_CONFIG.images.digitalMarketing,
    featured: true,
  },
  {
    id: 'int-business-development',
    slug: 'business-development-sales',
    title: 'Business Development & Sales',
    domain: 'Client Outreach & Strategy',
    shortSummary:
      'Develop ethical client communication, lead research, pitch structuring, and relationship management skills through guided practice.',
    overview:
      'The Business Development & Sales Internship focuses on practical communication, understanding customer needs, presenting value clearly, and maintaining organized follow-ups. It is designed to strengthen professional confidence and real-world business thinking.',
    skills: [
      'Market research, prospect mapping, and structured outreach',
      'Consultative communication and active listening techniques',
      'Pitch deck structuring and value-oriented presentation skills',
      'Follow-up etiquette, CRM/spreadsheet tracking, and reporting',
      'Professional negotiation basics and team collaboration',
    ],
    assignments: [
      'Prepare a structured prospect research sheet for a defined target segment',
      'Draft professional outreach emails and WhatsApp introduction templates',
      'Deliver a guided mock pitch presentation with mentor feedback',
      'Submit a weekly activity tracker and learning reflection report',
    ],
    eligibility:
      'Students from management, commerce, arts, science, or engineering backgrounds eager to build client-facing and career skills.',
    duration: 'Flexible / Announced per batch (Editable)',
    mode: 'Online / Hybrid',
    certificateInfo:
      'TRiSIDE Internship Certificate granted upon fulfilling practical milestones and review criteria, verifiable via Registration Number and QR code once registry integration is active.',
    image: SITE_CONFIG.images.businessSales,
    featured: true,
  },
  {
    id: 'int-graphic-design',
    slug: 'graphic-design-content-creation',
    title: 'Graphic Design & Content Creation',
    domain: 'Visual Design & Media',
    shortSummary:
      'Create cohesive visual designs, social creatives, posters, and short-form digital content using accessible modern design tools.',
    overview:
      'This hands-on internship trains learners to turn ideas into clear, visually balanced digital assets. Participants practice visual hierarchy, color harmony, typography discipline, and short-form content assembly for educational and organizational communication.',
    skills: [
      'Visual layout principles, typography pairing, and color balance',
      'Designing social media posts, event posters, carousels, and banners',
      'Brand consistency across multi-format digital templates',
      'Short-form visual storytelling and reel thumbnail design',
      'Organizing creative deliverables and applying review feedback',
    ],
    assignments: [
      'Create a coordinated set of 5 social media creatives around a unified theme',
      'Design a workshop announcement poster and mobile-friendly invitation card',
      'Produce an educational carousel explaining a practical skill step-by-step',
      'Assemble a neat digital design portfolio showcasing all internship deliverables',
    ],
    eligibility:
      'Open to creative learners, college students, and freshers; no prior paid design software subscription is required.',
    duration: 'Flexible / Announced per batch (Editable)',
    mode: 'Online / Hybrid',
    certificateInfo:
      'Official TRiSIDE Internship Completion Certificate provided upon completing portfolio deliverables and mentor evaluation, carrying a unique Registration Number and QR code.',
    image: SITE_CONFIG.images.creativeStudio,
    featured: false,
  },
  {
    id: 'int-ai-digital-tools',
    slug: 'ai-digital-tools',
    title: 'AI & Digital Tools',
    domain: 'Modern Productivity & AI',
    shortSummary:
      'Apply modern AI assistants and cloud productivity tools responsibly to streamline research, writing, presentations, and workflows.',
    overview:
      'The AI & Digital Tools Internship equips students and young professionals with practical fluency in modern AI utilities and cloud productivity platforms. Emphasis is placed on thoughtful prompting, fact-checking, ethical usage, and tangible everyday efficiency.',
    skills: [
      'Structured prompting and iterative refinement with AI tools',
      'AI-assisted research organization, summarizing, and drafting',
      'Smart document, spreadsheet, and presentation workflow automation',
      'Visual and content ideation paired with human editorial review',
      'Responsible, accurate, and original use of AI in academic and workplace tasks',
    ],
    assignments: [
      'Create a practical prompt playbook tailored for student and career productivity',
      'Build a structured project dossier combining AI-assisted outlines with verified research',
      'Design a reusable spreadsheet and documentation workflow for a small team task',
      'Demonstrate a before-and-after productivity workflow during the final presentation',
    ],
    eligibility:
      'College students, freshers, educators, and young professionals from any academic stream.',
    duration: 'Flexible / Announced per batch (Editable)',
    mode: 'Online / Hybrid',
    certificateInfo:
      'TRiSIDE Internship Completion Certificate issued upon successful submission of practical assignments and project review, with Registration Number and QR code support.',
    image: SITE_CONFIG.images.aiTools,
    featured: true,
  },
];

export function getInternshipBySlug(slug: string): InternshipItem | undefined {
  return INTERNSHIPS.find((item) => item.slug === slug);
}
