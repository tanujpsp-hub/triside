import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  GraduationCap,
  Monitor,
  Search,
  Wrench,
} from 'lucide-react';
import {
  TRAINING_CATEGORIES,
  TRAINING_COURSES,
  TrainingCourse,
} from '../data/training';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';

export function TrainingAcademyPage() {
  const { query, navigate } = useRouter();
  const initialCategory = query.get('category') || 'all';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  useEffect(() => {
    const paramCat = query.get('category');
    if (paramCat && TRAINING_CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [query]);

  const visibleCategories =
    selectedCategory === 'all'
      ? TRAINING_CATEGORIES
      : TRAINING_CATEGORIES.filter((c) => c.id === selectedCategory);

  const filterCourses = (categoryId: string): TrainingCourse[] => {
    return TRAINING_COURSES.filter((course) => {
      if (course.categoryId !== categoryId) return false;
      if (!searchTerm.trim()) return true;
      const q = searchTerm.toLowerCase();
      return (
        course.title.toLowerCase().includes(q) ||
        course.overview.toLowerCase().includes(q) ||
        course.whatYouWillLearn.some((item) => item.toLowerCase().includes(q))
      );
    });
  };

  const totalMatching = visibleCategories.reduce(
    (sum, cat) => sum + filterCourses(cat.id).length,
    0
  );

  return (
    <div>
      <PageHeader
        eyebrow="TRiSIDE Training Academy"
        title="Practical Skill Tracks Across Five Domains"
        subtitle="Browse modular hands-on training courses in Robotics, Communication, Digital Literacy, Creative Design, and AI Skills. Batch schedules are configurable per cohort."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Training Academy' }]}
        action={
          <button
            type="button"
            onClick={() => navigate('/apply')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Register for a Course</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        }
      />

      <section className="py-10 lg:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Controls Row: Category Tabs + Pricing Filter + Search */}
          <div className="space-y-4 pb-8 border-b border-slate-200">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 hover:text-navy-900'
                }`}
              >
                All Categories ({TRAINING_COURSES.length})
              </button>
              {TRAINING_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedCategory(category.id)}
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

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search courses (e.g., Canva, Spoken English, Robotics)..."
                  aria-label="Search training courses"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
                />
              </div>

              <span className="text-xs sm:text-sm text-slate-500 tabular-nums whitespace-nowrap">
                {totalMatching} courses
              </span>
            </div>
          </div>

          {/* Empty State */}
          {totalMatching === 0 ? (
            <div className="my-12 py-14 px-6 text-center bg-slate-50 border border-slate-200 rounded-xl">
              <p className="font-display text-lg font-bold text-navy-900">
                No training courses matched your filters
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Adjust your search term or category selection to view available TRiSIDE courses.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchTerm('');
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 space-y-14">
              {visibleCategories.map((category) => {
                const courses = filterCourses(category.id);
                if (courses.length === 0) return null;

                return (
                  <div key={category.id} className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200">
                      <div>
                        <p className="font-mono text-xs font-semibold text-teal-700">
                          Category {category.index}
                        </p>
                        <h2 className="font-display text-2xl font-bold text-navy-900 mt-1">
                          {category.name}
                        </h2>
                        <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
                          {category.description}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
                        {courses.length} {courses.length === 1 ? 'course' : 'courses'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {courses.map((course) => {
                        const isExpanded = expandedCourseId === course.id;
                        return (
                          <article
                            key={course.id}
                            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col hover:border-teal-600/50 transition-colors"
                          >
                            {/* Quiet unboxed metadata line */}
                            <div className="flex items-center justify-between gap-2 text-xs mb-2">
                              <span className="text-slate-500">{course.mode}</span>
                            </div>

                            <h3 className="font-display text-lg font-bold text-navy-900">
                              {course.title}
                            </h3>
                            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                              {course.overview}
                            </p>

                            {/* Key Editable Meta */}
                            <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                              <div className="flex items-start gap-2">
                                <Clock className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                                <span>
                                  <strong className="text-navy-900 font-medium">Duration:</strong>{' '}
                                  {course.duration}
                                </span>
                              </div>
                              <div className="flex items-start gap-2">
                                <GraduationCap className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                                <span>
                                  <strong className="text-navy-900 font-medium">
                                    Eligibility:
                                  </strong>{' '}
                                  {course.eligibility}
                                </span>
                              </div>
                              <div className="flex items-start gap-2">
                                <Monitor className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                                <span>
                                  <strong className="text-navy-900 font-medium">Mode:</strong>{' '}
                                  {course.mode}
                                </span>
                              </div>
                            </div>

                            {/* Expandable Curriculum & Practical Activities */}
                            <div className="mt-4">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedCourseId(isExpanded ? null : course.id)
                                }
                                aria-expanded={isExpanded}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-navy-900 transition-colors cursor-pointer"
                              >
                                <span>
                                  {isExpanded
                                    ? 'Hide syllabus & practicals'
                                    : 'What you will learn & practicals'}
                                </span>
                                {isExpanded ? (
                                  <ChevronUp className="w-4 h-4" />
                                ) : (
                                  <ChevronDown className="w-4 h-4" />
                                )}
                              </button>

                              {isExpanded && (
                                <div className="mt-3 pt-3 border-t border-slate-100 space-y-4 text-xs text-slate-700">
                                  <div>
                                    <p className="font-semibold text-navy-900 mb-1.5">
                                      What You Will Learn
                                    </p>
                                    <ul className="space-y-1.5">
                                      {course.whatYouWillLearn.map((point) => (
                                        <li key={point} className="flex items-start gap-2">
                                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 mt-0.5 shrink-0" />
                                          <span className="leading-relaxed">{point}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>

                                  <div>
                                    <p className="font-semibold text-navy-900 mb-1.5">
                                      Practical Activities
                                    </p>
                                    <ul className="space-y-1.5">
                                      {course.practicalActivities.map((activity) => (
                                        <li key={activity} className="flex items-start gap-2">
                                          <Wrench className="w-3.5 h-3.5 text-gold-600 mt-0.5 shrink-0" />
                                          <span className="leading-relaxed">{activity}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>
                              )}
                            </div>

                            <div className="mt-auto pt-5">
                              <button
                                type="button"
                                onClick={() =>
                                  navigate(
                                    `/apply?interest=${encodeURIComponent(`Training: ${course.title}`)}`
                                  )
                                }
                                className="w-full py-2.5 px-4 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
                              >
                                Register Now
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-14 p-6 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600">
            <strong className="text-navy-900">Editable Batch Schedules:</strong> Course durations
            and upcoming cohort dates are updated centrally per intake and confirmed during
            registration enquiry.
          </div>
        </div>
      </section>
    </div>
  );
}
