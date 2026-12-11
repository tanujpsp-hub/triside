import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useRouter } from '../context/RouterContext';

interface NavLinkItem {
  label: string;
  to: string;
}

const ALL_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Internships', to: '/internships' },
  { label: 'Training Academy', to: '/training' },
  { label: 'Programs', to: '/programs' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Verify Certificate', to: '/verify' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const COMPACT_PRIMARY_LINKS = ALL_NAV_LINKS.slice(0, 5);
const COMPACT_MORE_LINKS = ALL_NAV_LINKS.slice(5);

export function Navbar() {
  const { path, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const isActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [path]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (to: string) => {
    navigate(to);
    setMobileOpen(false);
    setMoreOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-[72px] lg:h-20 flex items-center justify-between gap-2 sm:gap-4 xl:gap-5">
        {/* Zone 1: Brand Logo (Left) */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          aria-label="TRiSIDE Home"
          className="flex items-center shrink-0 cursor-pointer focus-visible:rounded-md"
        >
          <img
            src={SITE_CONFIG.logoUrl}
            alt="TRiSIDE — Learn. Build. Serve."
            className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
          />
        </button>

        {/* Zone 2A: Full 9-link navigation for wide desktops (xl+) */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-4 2xl:gap-5">
          {ALL_NAV_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => handleLinkClick(item.to)}
                className={`relative py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'text-navy-900 font-semibold'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 2B: Compact single-line desktop nav (lg to xl) preventing any 2-line wrap */}
        <nav aria-label="Main navigation" className="hidden lg:flex xl:hidden items-center gap-4">
          {COMPACT_PRIMARY_LINKS.map((item) => {
            const active = isActive(item.to);
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => handleLinkClick(item.to)}
                className={`relative py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active ? 'text-navy-900 font-semibold' : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600 rounded-full"
                  />
                )}
              </button>
            );
          })}

          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                COMPACT_MORE_LINKS.some((l) => isActive(l.to))
                  ? 'text-navy-900 font-semibold'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              More
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50">
                {COMPACT_MORE_LINKS.map((item) => {
                  const active = isActive(item.to);
                  return (
                    <button
                      key={item.to}
                      type="button"
                      onClick={() => handleLinkClick(item.to)}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-teal-50 text-teal-700 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Apply Now + MSME Logo (Upper Right) + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/apply')}
            className="px-2.5 py-2 sm:px-4 sm:py-2.5 text-[11px] sm:text-xs lg:text-sm font-semibold text-white bg-navy-900 hover:bg-teal-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Apply Now
          </button>

          <span aria-hidden="true" className="hidden sm:block h-7 w-px bg-slate-200 shrink-0" />

          <div className="flex flex-col items-center shrink-0">
            <img
              src={SITE_CONFIG.msmeLogoUrl}
              alt="Ministry of MSME, Govt. of India"
              className="h-8 sm:h-9 lg:h-10 w-auto object-contain"
            />
            <span className="hidden sm:block text-[9px] lg:text-[10px] font-mono font-semibold text-navy-900 tracking-tight leading-none mt-0.5 whitespace-nowrap">
              {SITE_CONFIG.msmeRegistrationNumber}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-lg text-navy-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Android & Mobile Responsive Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4.5rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-4 py-3 space-y-1">
            {ALL_NAV_LINKS.map((item) => {
              const active = isActive(item.to);
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleLinkClick(item.to)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-[15px] font-medium transition-colors cursor-pointer flex items-center justify-between ${
                    active
                      ? 'bg-teal-50 text-teal-700 font-semibold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-xs text-teal-700">Current</span>}
                </button>
              );
            })}
            <div className="pt-3 pb-2 border-t border-slate-100 space-y-3">
              <button
                type="button"
                onClick={() => handleLinkClick('/apply')}
                className="w-full py-3 px-4 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors cursor-pointer"
              >
                Apply Now
              </button>
              <div className="flex items-center justify-center gap-2 text-xs text-slate-600 pt-1">
                <span>MSME Reg. No.:</span>
                <span className="font-mono font-semibold text-navy-900">
                  {SITE_CONFIG.msmeRegistrationNumber}
                </span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
