import { ExternalLink, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';
import { useRouter } from '../context/RouterContext';

const QUICK_LINKS_COL_1 = [
  { label: 'Home', to: '/' },
  { label: 'Internships', to: '/internships' },
  { label: 'Training Academy', to: '/training' },
  { label: 'Programs', to: '/programs' },
  { label: 'Apply Now', to: '/apply' },
];

const QUICK_LINKS_COL_2 = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Verify Certificate', to: '/verify' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const { navigate } = useRouter();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-block bg-white rounded-xl px-4 py-2 cursor-pointer"
              aria-label="TRiSIDE Home"
            >
              <img
                src={SITE_CONFIG.logoUrl}
                alt="TRiSIDE — Learn. Build. Serve."
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </button>
            <p className="font-display text-base font-semibold text-white tracking-tight">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Practical skill development, hands-on internships, and career readiness programs for
              college students, freshers, and young professionals across India.
            </p>
            <p className="text-xs text-slate-400">
              Founded by <span className="text-slate-200 font-medium">{SITE_CONFIG.founder}</span>
            </p>
            <div className="inline-flex items-center gap-3 rounded-xl bg-navy-900/90 border border-navy-800 px-3.5 py-2.5">
              <div className="bg-white rounded-md px-2 py-1 shrink-0">
                <img
                  src={SITE_CONFIG.msmeLogoUrl}
                  alt="Ministry of MSME, Govt. of India"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div className="text-xs leading-snug">
                <p className="text-slate-400">MSME Registered (Govt. of India)</p>
                <p className="font-mono font-semibold text-white tracking-wide mt-0.5">
                  {SITE_CONFIG.msmeRegistrationNumber}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Column 1 */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS_COL_1.map((link) => (
                <li key={link.to}>
                  <button
                    type="button"
                    onClick={() => navigate(link.to)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column 2 */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Resources & Trust</h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS_COL_2.map((link) => (
                <li key={link.to}>
                  <button
                    type="button"
                    onClick={() => navigate(link.to)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">Connect with TRiSIDE</h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-teal-500 shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-500 shrink-0" />
                <span className="tabular-nums">WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
              </a>
            </div>

            <div className="pt-2">
              <p className="text-xs text-slate-400 mb-2.5">Social Channels</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
                  >
                    <span>{social.name}</span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {SITE_CONFIG.brandName}. All rights reserved. {SITE_CONFIG.tagline}
          </p>
          <p>{SITE_CONFIG.locationLabel}</p>
        </div>
      </div>
    </footer>
  );
}
