import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Play,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { INTERNSHIPS } from '../data/internships';
import { TRAINING_CATEGORIES, getCoursesByCategory } from '../data/training';
import { TESTIMONIAL_SLOTS } from '../data/media';
import { useRouter } from '../context/RouterContext';
import { SafeImage } from '../components/SafeImage';

const LEARNING_PILLARS = [
  {
    index: '01',
    title: 'Learn',
    subtitle: 'Foundational clarity before tools',
    description:
      'Every workshop, course, and internship begins with plain-language fundamentals—helping students from any academic stream grasp modern digital, technical, and communication concepts comfortably.',
    accentClass: 'text-teal-700',
  },
  {
    index: '02',
    title: 'Build',
    subtitle: 'Practical assignments over passive lectures',
    description:
      'Learners actively assemble websites, campaign calendars, graphic portfolios, robotics circuits, and mock interviews—turning classroom knowledge into tangible work samples.',
    accentClass: 'text-gold-600',
  },
  {
    index: '03',
    title: 'Serve',
    subtitle: 'Applying skills with integrity and purpose',
    description:
      'Skills create lasting value when applied ethically to real workplaces, small businesses, campuses, and communities—strengthening confidence and career readiness.',
    accentClass: 'text-coral-600',
  },
];

const WHY_CHOOSE_POINTS = [
  {
    icon: Wrench,
    title: 'Hands-On Practical Curriculum',
    description:
      'Sessions prioritize real exercises, structured assignments, and guided review over rote note-taking.',
  },
  {
    icon: Compass,
    title: 'Built for Students & Freshers',
    description:
      'Accessible entry pathways for learners across Arts, Commerce, Science, Management, and Engineering streams.',
  },
  {
    icon: ShieldCheck,
    title: 'Verifiable Certificate Framework',
    description:
      'Certificates are structured with unique Registration Numbers and QR codes for transparent institutional verification.',
  },
  {
    icon: BookOpen,
    title: 'Guided by Educator Leadership',
    description:
      'Founded by Dr. Vinika Manglani with a focus on discipline, authentic mentorship, and honest career guidance.',
  },
];

const PROJECT_DELIVERABLES = [
  {
    track: 'Web & Data Analytics',
    title: 'Responsive Websites & Interactive Data Dashboards',
    summary:
      'Learners build mobile-friendly portfolio websites, cleaned analytical sheets, and clear visual insight reports.',
    image: SITE_CONFIG.images.webBuilder,
  },
  {
    track: 'Robotics & STEM',
    title: 'Sensor-Driven Mini Prototypes & Circuits',
    summary:
      'Hands-on assembly of starter automation modules, obstacle-sensing rovers, and documented STEM builds.',
    image: SITE_CONFIG.images.robotics,
  },
  {
    track: 'Verified Outcomes & Recognition',
    title: 'Reviewed Deliverables & Completion Certificates',
    summary:
      'Structured campaign calendars, formal resumes, reviewed presentations, and verifiable TRiSIDE completion certificates.',
    image: SITE_CONFIG.images.certificate,
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const [selectedCategoryId, setSelectedCategoryId] = useState(TRAINING_CATEGORIES[0].id);

  const featuredInternships = INTERNSHIPS;
  const activeCategory =
    TRAINING_CATEGORIES.find((cat) => cat.id === selectedCategoryId) || TRAINING_CATEGORIES[0];
  const previewCourses = getCoursesByCategory(activeCategory.id).slice(0, 4);

  return (
    <div>
      {/* HERO SECTION — Balanced 2-column architectural split */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-teal-700 tracking-tight mb-4">
                TRiSIDE · {SITE_CONFIG.tagline}
              </p>
              <h1 className="font-display text-[2.2rem] sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-navy-900 leading-[1.1]">
                Build Skills. Create Opportunities. Shape Your Future.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Discover practical learning, internships and skill development opportunities with
                TRiSIDE.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => navigate('/internships')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Internships</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/training')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-navy-900 border border-slate-300 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Training</span>
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500">
                <span>{INTERNSHIPS.length} Practical Internships</span>
                <span aria-hidden="true">·</span>
                <span>5 Training Academy Tracks</span>
                <span aria-hidden="true">·</span>
                <span>Verified Certificates</span>
              </div>
            </div>

            {/* Right Visual Anchor */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={SITE_CONFIG.images.hero}
                  alt="Indian college students and mentor collaborating around laptops at a TRiSIDE practical learning session"
                  className="w-full h-full lg:h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 via-navy-950/35 to-transparent p-5 sm:p-6">
                  <p className="text-xs font-medium text-teal-200">
                    Practical Education & Career Readiness
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white mt-0.5">
                    Guided hands-on learning for college students, freshers, and young professionals.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Full-Width 3-Column Strip Below Hero Split */}
          <div className="mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3.5">
              <span className="font-mono text-xs font-semibold text-teal-700 pt-1">01</span>
              <div>
                <h2 className="font-display text-sm font-semibold text-navy-900">
                  Real-World Internships
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Structured tasks in Data Analytics, Web Building, Marketing, Sales, Graphic
                  Design, and AI Tools.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="font-mono text-xs font-semibold text-gold-600 pt-1">02</span>
              <div>
                <h2 className="font-display text-sm font-semibold text-navy-900">
                  Multi-Track Training Academy
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  27 modular courses across Robotics, Communication, Digital Literacy, Design & AI.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="font-mono text-xs font-semibold text-coral-600 pt-1">03</span>
              <div>
                <h2 className="font-display text-sm font-semibold text-navy-900">
                  Campus & Community Programs
                </h2>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  College workshops, Women Skill Development, Entrepreneurship, and Learn & Earn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED INTERNSHIPS */}
      <section className="py-16 lg:py-22 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal-700 mb-2">Practical Experience</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Featured Internships
              </h2>
              <p className="mt-2.5 text-slate-600">
                Build verifiable project portfolios through mentor-guided assignments designed for
                students and freshers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/internships')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>View all {INTERNSHIPS.length} internships</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredInternships.map((internship) => (
              <article
                key={internship.id}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-teal-600/50 transition-colors duration-200 flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <SafeImage
                    src={internship.image}
                    alt={internship.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-medium text-teal-700">{internship.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span>{internship.mode}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-900">
                    {internship.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                    {internship.shortSummary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => navigate(`/internships/${internship.slug}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-teal-700 transition-colors cursor-pointer"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/apply?interest=${encodeURIComponent(`Internship: ${internship.title}`)}`)
                      }
                      className="text-xs font-semibold text-teal-700 hover:text-navy-900 transition-colors cursor-pointer"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR TRAINING PROGRAMS */}
      <section className="py-16 lg:py-22 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal-700 mb-2">Training Academy</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Popular Training Programs
              </h2>
              <p className="mt-2.5 text-slate-600">
                Explore five structured skill tracks—from robotics and digital literacy to
                communication, creative design, and AI tools.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/training')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Open full Training Academy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Category Selector Bar */}
          <div
            role="tablist"
            aria-label="Training categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8"
          >
            {TRAINING_CATEGORIES.map((category) => {
              const active = category.id === selectedCategoryId;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-navy-900'
                  }`}
                >
                  {category.index}. {category.shortName}
                </button>
              );
            })}
          </div>

          {/* Active Category Overview + Course Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
              <div className="aspect-[4/3] bg-slate-100">
                <SafeImage
                  src={activeCategory.image}
                  alt={activeCategory.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="font-mono text-xs text-teal-700 font-medium">
                  Category {activeCategory.index}
                </p>
                <h3 className="font-display text-lg font-bold text-navy-900 mt-1">
                  {activeCategory.name}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {activeCategory.description}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(`/training?category=${activeCategory.id}`)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900 transition-colors cursor-pointer"
                >
                  <span>Explore all courses in this track</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {previewCourses.map((course) => (
                <div
                  key={course.id}
                  className="p-5 bg-white border border-slate-200 rounded-xl hover:border-teal-600/50 transition-colors flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-2">
                    <span className="text-slate-500">{course.mode}</span>
                  </div>
                  <h4 className="font-display text-base font-bold text-navy-900">{course.title}</h4>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                    {course.overview}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => navigate(`/training?category=${course.categoryId}`)}
                      className="text-xs font-semibold text-slate-600 hover:text-navy-900 transition-colors cursor-pointer"
                    >
                      Course details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/apply?interest=${encodeURIComponent(`Training: ${course.title}`)}`)
                      }
                      className="text-xs font-semibold text-teal-700 hover:text-navy-900 transition-colors cursor-pointer"
                    >
                      Register Now →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE TRiSIDE */}
      <section className="py-16 lg:py-22 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-teal-700 mb-2">Built for Real Capability</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Why Choose TRiSIDE?
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                TRiSIDE is designed as a modern skill development and career readiness platform—not
                an exam coaching center. We focus on honest mentorship, practical assignments, and
                repeatable habits that help learners grow steadily.
              </p>
              <div className="mt-6 space-y-2.5 text-sm text-slate-700">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
                  <span>Transparent learning expectations with zero false placement promises</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
                  <span>Practical assignments you can demonstrate to colleges and employers</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
                  <span>Dedicated focus on communication, technical fluency, and confidence</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-6 bg-white border border-slate-200 rounded-xl"
                  >
                    <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* OUR LEARNING APPROACH — LEARN. BUILD. SERVE. */}
      <section className="py-16 lg:py-22 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-teal-700 mb-2">Our Learning Approach</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
              Learn. Build. Serve.
            </h2>
            <p className="mt-2.5 text-slate-600 leading-relaxed">
              Every internship, training course, and institutional workshop at TRiSIDE follows a
              three-stage progression rooted in genuine understanding and practical contribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEARNING_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="p-7 bg-slate-50/70 border border-slate-200 rounded-xl flex flex-col"
              >
                <span className={`font-mono text-sm font-semibold ${pillar.accentClass}`}>
                  {pillar.index}
                </span>
                <h3 className="font-display text-2xl font-bold text-navy-900 mt-3">
                  {pillar.title}
                </h3>
                <p className="text-sm font-medium text-slate-800 mt-1">{pillar.subtitle}</p>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT PROJECTS & ACHIEVEMENTS */}
      <section className="py-16 lg:py-22 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal-700 mb-2">Practical Outcomes</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Student Projects & Achievements
              </h2>
              <p className="mt-2.5 text-slate-600">
                Learners graduate from TRiSIDE programs with demonstrable assignments and project
                artifacts. Verified cohort showcases will be featured here as batches publish work.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Visit Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECT_DELIVERABLES.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-medium text-teal-700">{item.track}</p>
                  <h3 className="font-display text-lg font-bold text-navy-900 mt-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT TESTIMONIALS PREVIEW */}
      <section className="py-16 lg:py-22 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal-700 mb-2">Student Testimonials</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Real Learners. Real Experiences. Real Achievements.
              </h2>
              <p className="mt-2.5 text-slate-600">
                We feature authentic video stories shared directly by TRiSIDE learners on YouTube,
                Instagram, and Facebook—never fabricated reviews or artificial star ratings.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/testimonials')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900 transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Explore Testimonials</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIAL_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="bg-slate-50/70 border border-slate-200 rounded-xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-slate-200">
                  <SafeImage
                    src={slot.thumbnail}
                    alt={slot.programCompleted}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-navy-950/45 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/95 text-navy-900 flex items-center justify-center shadow-sm">
                      <Play className="w-5 h-5 ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-navy-900">{slot.platform}</span>
                    <span aria-hidden="true">·</span>
                    <span>Video Story Slot</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-navy-900 mt-1.5">
                    {slot.programCompleted}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed flex-1">
                    Reserved for verified TRiSIDE learner video feedback once official batch videos
                    are published.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/testimonials')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-navy-900 transition-colors cursor-pointer"
                  >
                    <span>View Testimonials Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-16 lg:py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-teal-400 mb-2">Next Step</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Start Your Journey Today!
              </h2>
              <p className="mt-3 text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
                Whether you are looking for your first practical internship, a focused skill
                training batch, or a workshop for your college campus, TRiSIDE is ready to help you
                learn, build, and grow.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate('/apply')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-gold-500 text-navy-950 text-sm font-bold hover:bg-gold-600 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <Briefcase className="w-4 h-4" />
                <span>Apply Now</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/verify')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-navy-800 text-white border border-navy-700 text-sm font-semibold hover:bg-navy-700 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>Verify Certificate</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
