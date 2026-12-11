import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/media';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [mediaFilter, setMediaFilter] = useState<'all' | 'photo' | 'video'>('all');
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeCategory !== 'All' && item.category !== activeCategory) return false;
    if (mediaFilter !== 'all' && item.type !== mediaFilter) return false;
    return true;
  });

  const photoItems = filteredItems.filter((item) => item.type === 'photo');
  const activeLightboxIndex = lightboxPhotoId
    ? photoItems.findIndex((p) => p.id === lightboxPhotoId)
    : -1;
  const activeLightboxItem: GalleryItem | null =
    activeLightboxIndex >= 0 ? photoItems[activeLightboxIndex] : null;

  useEffect(() => {
    if (!activeLightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhotoId(null);
      } else if (e.key === 'ArrowRight' && photoItems.length > 1) {
        const nextIdx = (activeLightboxIndex + 1) % photoItems.length;
        setLightboxPhotoId(photoItems[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && photoItems.length > 1) {
        const prevIdx = (activeLightboxIndex - 1 + photoItems.length) % photoItems.length;
        setLightboxPhotoId(photoItems[prevIdx].id);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [activeLightboxItem, activeLightboxIndex, photoItems]);

  const navigateLightbox = (direction: -1 | 1) => {
    if (photoItems.length <= 1 || activeLightboxIndex < 0) return;
    const nextIdx = (activeLightboxIndex + direction + photoItems.length) % photoItems.length;
    setLightboxPhotoId(photoItems[nextIdx].id);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Photo & Video Gallery"
        title="Moments of Practical Learning"
        subtitle="Explore training workshops, robotics activities, internship sessions, student projects, and certificate ceremonies. Preview images below are replaceable with official TRiSIDE batch photographs."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter & Media Switch */}
          <div className="space-y-4 pb-8 border-b border-slate-200">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeCategory === 'All'
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                All Categories
              </button>
              {GALLERY_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeCategory === category
                      ? 'bg-navy-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Filter media type"
                className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
              >
                {[
                  { id: 'all', label: 'All Media' },
                  { id: 'photo', label: 'Photos' },
                  { id: 'video', label: 'Videos' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMediaFilter(tab.id as 'all' | 'photo' | 'video')}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      mediaFilter === tab.id
                        ? 'bg-white text-navy-900 shadow-sm'
                        : 'text-slate-600 hover:text-navy-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
                Showing {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 ? (
            <div className="my-12 py-14 px-6 text-center bg-slate-50 border border-slate-200 rounded-xl">
              <p className="font-display text-lg font-bold text-navy-900">
                No media items in this filter yet
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Switch back to All Media or select another category to preview gallery slots.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setMediaFilter('all');
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
              >
                Show All Media
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-teal-600/50 transition-colors"
                >
                  {item.type === 'photo' ? (
                    <button
                      type="button"
                      onClick={() => setLightboxPhotoId(item.id)}
                      className="relative aspect-[4/3] bg-slate-100 overflow-hidden text-left cursor-pointer"
                      aria-label={`Open full preview of ${item.title}`}
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-navy-950/75 text-white flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </button>
                  ) : (
                    <div className="relative aspect-[4/3] bg-slate-200 overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-navy-950/45 flex items-center justify-center">
                        <a
                          href={item.videoUrl || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${item.title} on ${item.platform}`}
                          className="w-14 h-14 rounded-full bg-white text-navy-900 hover:bg-gold-500 hover:text-navy-950 flex items-center justify-center transition-colors shadow-md"
                        >
                          <Play className="w-6 h-6 ml-0.5" />
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-teal-700">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.type === 'video' ? `Video (${item.platform})` : 'Photo'}
                      </span>
                    </div>

                    <h2 className="font-display text-base font-bold text-navy-900 mt-1.5">
                      {item.title}
                    </h2>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed flex-1">
                      {item.caption}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                      <span className="text-slate-400">
                        {item.isSamplePlaceholder ? 'Replaceable preview media' : 'Official TRiSIDE'}
                      </span>

                      {item.type === 'photo' ? (
                        <button
                          type="button"
                          onClick={() => setLightboxPhotoId(item.id)}
                          className="font-semibold text-teal-700 hover:text-navy-900 cursor-pointer"
                        >
                          View Full Photo
                        </button>
                      ) : (
                        <a
                          href={item.videoUrl || '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:text-navy-900"
                        >
                          <span>Open on {item.platform}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Photo Lightbox Overlay */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-navy-950/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxPhotoId(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
              <div className="min-w-0 pr-4">
                <p className="text-xs font-medium text-teal-700">{activeLightboxItem.category}</p>
                <h3 className="font-display text-base font-bold text-navy-900 truncate">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhotoId(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-navy-900 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-slate-950 aspect-[16/10] max-h-[68vh] flex items-center justify-center">
              <SafeImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="w-full h-full object-contain"
              />

              {photoItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-navy-900 hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-navy-900 hover:bg-white flex items-center justify-center shadow-md cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
              <p>{activeLightboxItem.caption}</p>
              <span className="font-mono text-slate-400 tabular-nums shrink-0">
                {activeLightboxIndex + 1} / {photoItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
