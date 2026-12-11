import { useState } from 'react';
import { ArrowRight, Award, Clock, Monitor, Search } from 'lucide-react';
import { INTERNSHIPS } from '../data/internships';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function InternshipsPage() {
  const { navigate } = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = INTERNSHIPS.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.domain.toLowerCase().includes(q) ||
      item.shortSummary.toLowerCase().includes(q) ||
      item.skills.some((s) => s.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <PageHeader
        eyebrow="Practical Internships"
        title="Gain Structured Real-World Experience"
        subtitle="Explore six mentor-guided internship tracks designed for college students, freshers, and career starters to build practical work samples."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Internships' }]}
        action={
          <button
            type="button"
            onClick={() => navigate('/apply')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Apply for Internship</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Count Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search internships or skills..."
                aria-label="Search internships"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
              />
            </div>
            <p className="text-sm text-slate-500 tabular-nums">
              Showing {filtered.length} of {INTERNSHIPS.length} internships
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="py-16 text-center bg-slate-50 border border-slate-200 rounded-xl px-6">
              <p className="font-display text-lg font-semibold text-navy-900">
                No internships match "{searchQuery}"
              </p>
              <p className="text-sm text-slate-600 mt-2">
                Try clearing your search to browse all six TRiSIDE internship tracks.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 text-sm font-semibold text-teal-700 hover:text-navy-900 cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((internship) => (
                <article
                  key={internship.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-teal-600/60 transition-colors flex flex-col"
                >
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={internship.image}
                      alt={internship.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-medium text-teal-700">{internship.domain}</p>
                    <h2 className="font-display text-xl font-bold text-navy-900 mt-1.5">
                      {internship.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                      {internship.shortSummary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{internship.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Monitor className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{internship.mode}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>Verified Certificate upon completion</span>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => navigate(`/internships/${internship.slug}`)}
                        className="flex-1 py-2.5 px-4 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        View Details
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/apply?interest=${encodeURIComponent(`Internship: ${internship.title}`)}`
                          )
                        }
                        className="py-2.5 px-4 rounded-lg border border-slate-300 text-navy-900 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Honest Disclaimer Notice */}
          <div className="mt-12 p-6 bg-slate-50 border border-slate-200 rounded-xl">
            <h3 className="font-display text-base font-bold text-navy-900">
              How TRiSIDE Internships Work
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
              TRiSIDE internships are skill-building and practical project experiences focused on
              developing real work capability. Batch schedules and cohort durations are shared at
              the time of onboarding. Completion certificates are issued only after finishing the
              assigned practical deliverables and mentor review.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
