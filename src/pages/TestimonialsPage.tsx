import { useState } from 'react';
import { ExternalLink, Facebook, Instagram, Play, Video, Youtube } from 'lucide-react';
import { TESTIMONIAL_SLOTS, VideoPlatform } from '../data/media';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

function PlatformIcon({ platform }: { platform: VideoPlatform }) {
  if (platform === 'YouTube') return <Youtube className="w-4 h-4 text-red-600" />;
  if (platform === 'Instagram') return <Instagram className="w-4 h-4 text-pink-600" />;
  return <Facebook className="w-4 h-4 text-blue-600" />;
}

export function TestimonialsPage() {
  const { navigate } = useRouter();
  const [platformFilter, setPlatformFilter] = useState<'All' | VideoPlatform>('All');

  const filtered = TESTIMONIAL_SLOTS.filter((item) =>
    platformFilter === 'All' ? true : item.platform === platformFilter
  );

  return (
    <div>
      <PageHeader
        eyebrow="Learner Stories"
        title="Real Learners. Real Experiences. Real Achievements."
        subtitle="We believe authentic learner voices matter more than written marketing claims. This space is dedicated to verified TRiSIDE student video stories hosted on YouTube, Instagram, and Facebook."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Testimonials' }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Transparency Banner */}
          <div className="p-5 sm:p-6 bg-slate-50 border border-slate-200 rounded-xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <Video className="w-5 h-5 text-teal-700 mt-0.5 shrink-0" />
              <div className="text-sm text-slate-600 leading-relaxed">
                <strong className="text-navy-900">Authentic Video Testimonials Policy:</strong>{' '}
                TRiSIDE does not publish fabricated student reviews or invented star ratings. The
                cards below represent ready video slots configured for official YouTube, Instagram,
                and Facebook testimonial links as batches complete.
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                navigate(
                  `/contact?subject=${encodeURIComponent('Submit Learner Video Testimonial')}`
                )
              }
              className="px-4 py-2.5 rounded-lg bg-navy-900 text-white text-xs sm:text-sm font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
            >
              Share Your Experience
            </button>
          </div>

          {/* Platform Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div
              role="group"
              aria-label="Filter testimonials by video platform"
              className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
            >
              {(['All', 'YouTube', 'Instagram', 'Facebook'] as const).map((platform) => (
                <button
                  key={platform}
                  type="button"
                  onClick={() => setPlatformFilter(platform)}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors cursor-pointer ${
                    platformFilter === platform
                      ? 'bg-white text-navy-900 shadow-sm font-semibold'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {platform}
                </button>
              ))}
            </div>

            <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
              {filtered.length} video {filtered.length === 1 ? 'slot' : 'slots'}
            </p>
          </div>

          {/* Testimonial Video Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-teal-600/50 transition-colors"
              >
                <div className="relative aspect-[16/10] bg-slate-200 overflow-hidden">
                  <SafeImage
                    src={item.thumbnail}
                    alt={`${item.studentName} — ${item.programCompleted}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-navy-950/45 flex items-center justify-center">
                    <a
                      href={item.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch video on ${item.platform}`}
                      className="w-14 h-14 rounded-full bg-white text-navy-900 hover:bg-gold-500 hover:text-navy-950 flex items-center justify-center transition-colors shadow-md"
                    >
                      <Play className="w-6 h-6 ml-0.5" />
                    </a>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1.5 font-medium text-navy-900">
                      <PlatformIcon platform={item.platform} />
                      <span>{item.platform}</span>
                    </span>
                    <span className="text-slate-500">
                      {item.status === 'published' ? 'Published Video' : 'Awaiting Video Link'}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-navy-900 mt-3">
                    {item.studentName}
                  </h2>
                  <p className="text-sm font-medium text-teal-700 mt-0.5">
                    {item.programCompleted}
                  </p>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed flex-1">
                    {item.note}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 space-y-3">
                    <p className="text-[11px] font-mono text-slate-400 truncate">
                      Source URL: {item.videoUrl}
                    </p>
                    <a
                      href={item.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
                    >
                      <span>Watch Video on {item.platform}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
