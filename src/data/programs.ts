import { SITE_CONFIG } from './siteConfig';

export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  audience: string;
  format: string;
  summary: string;
  objectives: string[];
  image: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'student-skill-development',
    index: '01',
    title: 'Student Skill Development',
    audience: 'College Students & Freshers',
    format: 'Cohort-Based · Online / Hybrid',
    summary:
      'Structured practical modules bridging classroom academics with workplace-ready digital, technical, and communication capabilities.',
    objectives: [
      'Hands-on exercises in digital productivity, communication, and modern tools',
      'Guided mini-projects that help learners build tangible work samples',
      'Mentorship focused on discipline, curiosity, and career clarity',
    ],
    image: SITE_CONFIG.images.hero,
  },
  {
    id: 'college-workshops',
    index: '02',
    title: 'College Workshops',
    audience: 'Colleges, Universities & Student Clubs',
    format: 'On-Campus / Interactive Seminar',
    summary:
      'Focused 1-day to multi-day institutional workshops covering robotics, AI tools, communication skills, design, and career readiness.',
    objectives: [
      'Activity-oriented sessions designed for active student participation',
      'Customizable curriculum aligned with department and semester goals',
      'Verified participation certificates for registered attendees',
    ],
    image: SITE_CONFIG.images.communication,
  },
  {
    id: 'entrepreneurship-development',
    index: '03',
    title: 'Entrepreneurship Development',
    audience: 'Aspiring Founders & Self-Starters',
    format: 'Practical Mentorship & Labs',
    summary:
      'Encouraging young minds to identify real local problems, validate practical ideas, and build digital-first micro-ventures responsibly.',
    objectives: [
      'Problem discovery, customer conversations, and simple business planning',
      'Leveraging websites, social media, and AI tools on lean budgets',
      'Ethical sales communication and sustainable service delivery basics',
    ],
    image: SITE_CONFIG.images.businessSales,
  },
  {
    id: 'women-skill-development',
    index: '04',
    title: 'Women Skill Development',
    audience: 'Women Students, Homemakers & Returnees',
    format: 'Supportive Flexible Batches',
    summary:
      'Accessible, encouraging learning pathways helping women build digital literacy, creative design, communication, and independent earning skills.',
    objectives: [
      'Beginner-friendly pace with clear step-by-step mentorship',
      'Practical skills in digital tools, content design, and communication',
      'Flexible online and hybrid learning options designed for real schedules',
    ],
    image: SITE_CONFIG.images.computerLiteracy,
  },
  {
    id: 'learn-and-earn',
    index: '05',
    title: 'Learn & Earn Initiatives',
    audience: 'Motivated College Learners & Youth',
    format: 'Skill-First Project Pathways',
    summary:
      'Guided pathways that help students apply newly learned digital, design, website, and outreach skills toward real-world freelance and project opportunities.',
    objectives: [
      'Building a credible work portfolio before approaching real clients',
      'Understanding project scoping, deadlines, and ethical client service',
      'Focus on genuine skill value rather than unrealistic income promises',
    ],
    image: SITE_CONFIG.images.digitalMarketing,
  },
];
