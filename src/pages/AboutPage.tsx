import { ArrowRight, BookOpen, Compass, Eye, Target, Wrench } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

const APPROACH_STEPS = [
  {
    index: '01',
    title: 'Learn',
    accent: 'text-teal-700',
    description:
      'Build genuine conceptual understanding through clear, jargon-free instruction suited for students and beginners across all academic streams.',
  },
  {
    index: '02',
    title: 'Build',
    accent: 'text-gold-600',
    description:
      'Apply every concept immediately through guided assignments, digital portfolios, websites, robotics prototypes, and structured presentations.',
  },
  {
    index: '03',
    title: 'Serve',
    accent: 'text-coral-600',
    description:
      'Use practical competence ethically to contribute to teams, workplaces, small businesses, and community initiatives with professionalism.',
  },
];

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHeader
        eyebrow="About TRiSIDE"
        title="Practical Learning Built Around Real Capability"
        subtitle="TRiSIDE is an Indian skill development and career development organization committed to practical education, structured internships, and ethical professional growth."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* About TRiSIDE & Visual Split */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-sm font-semibold text-teal-700">Who We Are</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                Bridging Classroom Education and Workplace Readiness
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Many college students, fresh graduates, and aspiring professionals possess strong
                academic potential yet lack structured opportunities to practice modern digital,
                technical, and communication skills before stepping into real-world responsibilities.
              </p>
              <p className="text-slate-600 leading-relaxed">
                TRiSIDE was created to address this gap thoughtfully. Rather than operating as a
                conventional exam coaching institute, TRiSIDE focuses on practical training,
                mentor-reviewed internships, hands-on workshops, and inclusive community programs
                grounded in our core philosophy: <strong className="text-navy-900">Learn. Build. Serve.</strong>
              </p>
              <div className="pt-2 inline-flex items-center gap-3.5 rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 self-start">
                <img
                  src={SITE_CONFIG.msmeLogoUrl}
                  alt="Ministry of MSME, Govt. of India"
                  className="h-9 w-auto object-contain shrink-0"
                />
                <div className="text-xs leading-snug">
                  <p className="font-semibold text-navy-900">MSME Registered Organization</p>
                  <p className="font-mono text-teal-700 font-semibold mt-0.5">
                    Udyam Reg. No.: {SITE_CONFIG.msmeRegistrationNumber}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={SITE_CONFIG.images.hero}
                  alt="Students and mentor collaborating at a TRiSIDE learning session"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Leadership Section */}
      <section className="py-12 lg:py-16 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-slate-200 rounded-2xl p-6 sm:p-10">
            <div className="lg:col-span-4">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={SITE_CONFIG.images.communication}
                  alt="Leadership and mentoring at TRiSIDE"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm font-semibold text-teal-700">Founder</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                {SITE_CONFIG.founder}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                TRiSIDE is founded by <strong className="text-navy-900">{SITE_CONFIG.founder}</strong>{' '}
                with a dedicated commitment to making practical skill education accessible,
                structured, and meaningful for Indian students, freshers, women learners, and young
                professionals.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Under this guidance, every TRiSIDE curriculum emphasizes clear fundamentals,
                hands-on execution, respectful mentorship, and honest communication—helping
                learners develop genuine self-reliance and career confidence without exaggerated
                claims.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-slate-50/70 border border-slate-200 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-navy-900">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To deliver accessible, hands-on internships, skill training programs, and
                institutional workshops that equip students and young professionals with practical
                digital, technical, and communication capabilities they can demonstrate with
                confidence.
              </p>
            </div>

            <div className="p-8 bg-slate-50/70 border border-slate-200 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-lg bg-gold-100 text-gold-600 flex items-center justify-center">
                <Eye className="w-5 h-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-navy-900">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed">
                To cultivate a generation of self-reliant, adaptable, and ethically grounded
                learners across India who continuously build relevant skills, create constructive
                opportunities, and serve society through meaningful work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Philosophy & Practical Experience */}
      <section className="py-12 lg:py-16 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <BookOpen className="w-5 h-5 text-teal-700" />
              <h3 className="font-display text-lg font-bold text-navy-900">Learning Philosophy</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                True learning happens when curiosity meets consistent practice. We design sessions
                that encourage questions, active participation, and gradual mastery rather than
                passive memorization.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <Wrench className="w-5 h-5 text-gold-600" />
              <h3 className="font-display text-lg font-bold text-navy-900">Practical Experience</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every course and internship centers on real outputs—websites, creative assets,
                sensor prototypes, documents, campaign plans, and communication exercises that build
                lasting capability.
              </p>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <Compass className="w-5 h-5 text-coral-600" />
              <h3 className="font-display text-lg font-bold text-navy-900">Honest Career Growth</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We focus on strengthening genuine employability, entrepreneurial readiness, and
                self-confidence—never making misleading job guarantees or inflated promises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach: Learn. Build. Serve. */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-teal-700 mb-2">Our Approach</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Learn. Build. Serve.
            </h2>
            <p className="mt-2.5 text-slate-600 leading-relaxed">
              Three balanced pillars reflected in the TRiSIDE emblem and woven into every learner
              journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.title}
                className="p-7 bg-slate-50/70 border border-slate-200 rounded-xl"
              >
                <span className={`font-mono text-sm font-semibold ${step.accent}`}>
                  {step.index}
                </span>
                <h3 className="font-display text-2xl font-bold text-navy-900 mt-3">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => navigate('/internships')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
            >
              <span>Explore Internships</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/training')}
              className="px-6 py-3 rounded-lg bg-white border border-slate-300 text-navy-900 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors cursor-pointer"
            >
              Explore Training Academy
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-6 py-3 rounded-lg bg-white border border-slate-300 text-navy-900 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors cursor-pointer"
            >
              Contact TRiSIDE
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
