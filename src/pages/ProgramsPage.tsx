import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROGRAMS } from '../data/programs';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function ProgramsPage() {
  const { navigate } = useRouter();

  return (
    <div>
      <PageHeader
        eyebrow="Special Initiatives & Institutional Tracks"
        title="TRiSIDE Programs"
        subtitle="Focused initiatives tailored for college campuses, emerging entrepreneurs, women learners, and students seeking skill-driven growth pathways."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Programs' }]}
        action={
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Enquire for Your Institution</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {PROGRAMS.map((program, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={program.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-slate-50/60 border border-slate-200 rounded-2xl overflow-hidden"
              >
                <div
                  className={`lg:col-span-5 min-h-[240px] bg-slate-100 ${
                    isEven ? 'lg:order-2' : ''
                  }`}
                >
                  <SafeImage
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center ${
                    isEven ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-mono font-semibold text-teal-700">
                      Program {program.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{program.audience}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.format}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 mt-2">
                    {program.title}
                  </h2>

                  <p className="mt-3 text-slate-600 leading-relaxed">{program.summary}</p>

                  <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                    {program.objectives.map((objective) => (
                      <li key={objective} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-teal-600 mt-0.5 shrink-0" />
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/apply?interest=${encodeURIComponent(`Program: ${program.title}`)}`)
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Apply / Register</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/contact?subject=${encodeURIComponent(`Enquiry: ${program.title}`)}`)
                      }
                      className="px-5 py-2.5 rounded-lg bg-white border border-slate-300 text-navy-900 text-sm font-semibold hover:border-teal-600 hover:text-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Request Details
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
