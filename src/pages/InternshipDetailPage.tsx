import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardList,
  Clock,
  GraduationCap,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import { INTERNSHIPS, getInternshipBySlug } from '../data/internships';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

interface InternshipDetailPageProps {
  slug: string;
}

export function InternshipDetailPage({ slug }: InternshipDetailPageProps) {
  const { navigate } = useRouter();
  const internship = getInternshipBySlug(slug);

  if (!internship) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h1 className="font-display text-2xl font-bold text-navy-900">Internship Not Found</h1>
          <p className="mt-3 text-slate-600">
            The internship track you requested is unavailable. Browse our current tracks below.
          </p>
          <button
            type="button"
            onClick={() => navigate('/internships')}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Internships</span>
          </button>
        </div>
      </section>
    );
  }

  const otherInternships = INTERNSHIPS.filter((item) => item.slug !== internship.slug).slice(0, 3);

  return (
    <div>
      <PageHeader
        eyebrow={`Internship Track · ${internship.domain}`}
        title={internship.title}
        subtitle={internship.shortSummary}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'Internships', to: '/internships' },
          { label: internship.title },
        ]}
        action={
          <button
            type="button"
            onClick={() =>
              navigate(`/apply?interest=${encodeURIComponent(`Internship: ${internship.title}`)}`)
            }
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Main Content Column */}
            <div className="lg:col-span-8 space-y-10">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <SafeImage
                  src={internship.image}
                  alt={internship.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>

              {/* Overview */}
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-900">Overview</h2>
                <p className="mt-3 text-slate-600 leading-relaxed text-base">
                  {internship.overview}
                </p>
              </div>

              {/* Skills to be Learned */}
              <div className="pt-8 border-t border-slate-200/80">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Skills You Will Learn
                </h2>
                <ul className="mt-4 space-y-3">
                  {internship.skills.map((skill) => (
                    <li key={skill} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-teal-600 mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Practical Assignments */}
              <div className="pt-8 border-t border-slate-200/80">
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  Practical Assignments
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Learners complete hands-on deliverables designed to strengthen their portfolio:
                </p>
                <div className="mt-4 space-y-3">
                  {internship.assignments.map((assignment, idx) => (
                    <div
                      key={assignment}
                      className="flex items-start gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <span className="font-mono text-xs font-semibold text-teal-700 pt-0.5">
                        0{idx + 1}
                      </span>
                      <span className="text-sm text-slate-700 leading-relaxed">{assignment}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certificate Information */}
              <div className="pt-8 border-t border-slate-200/80">
                <div className="p-6 rounded-xl bg-teal-50/60 border border-teal-600/20">
                  <div className="flex items-start gap-3.5">
                    <ShieldCheck className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                    <div>
                      <h2 className="font-display text-lg font-bold text-navy-900">
                        Certificate Information
                      </h2>
                      <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                        {internship.certificateInfo}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('/verify')}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-navy-900 transition-colors cursor-pointer"
                      >
                        <span>Learn how TRiSIDE certificate verification works</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Key Details Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Program Information
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-900">Eligibility</p>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">
                        {internship.eligibility}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-900">Duration</p>
                      <p className="text-slate-600 mt-0.5">{internship.duration}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Monitor className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-900">Learning Mode</p>
                      <p className="text-slate-600 mt-0.5">{internship.mode}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-900">Certification</p>
                      <p className="text-slate-600 mt-0.5">
                        Completion Certificate with Registration Number & QR code
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ClipboardList className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-900">Evaluation Basis</p>
                      <p className="text-slate-600 mt-0.5">
                        Submission of practical assignments & mentor review
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/apply?interest=${encodeURIComponent(`Internship: ${internship.title}`)}`
                      )
                    }
                    className="w-full py-3 px-4 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
                  >
                    Apply Now
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="w-full py-2.5 px-4 rounded-lg bg-white border border-slate-300 text-navy-900 text-sm font-medium hover:border-teal-600 hover:text-teal-700 transition-colors cursor-pointer"
                  >
                    Have a question? Contact Us
                  </button>
                </div>
              </div>
            </aside>
          </div>

          {/* Other Internships */}
          <div className="mt-16 pt-12 border-t border-slate-200">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-xl font-bold text-navy-900">
                Explore Other Internships
              </h2>
              <button
                type="button"
                onClick={() => navigate('/internships')}
                className="text-sm font-semibold text-teal-700 hover:text-navy-900 cursor-pointer"
              >
                View all
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherInternships.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(`/internships/${item.slug}`)}
                  className="text-left p-5 bg-slate-50 border border-slate-200 rounded-xl hover:border-teal-600/60 transition-colors cursor-pointer"
                >
                  <p className="text-xs font-medium text-teal-700">{item.domain}</p>
                  <h3 className="font-display text-base font-bold text-navy-900 mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2">{item.shortSummary}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
