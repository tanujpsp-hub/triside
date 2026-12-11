import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Mail,
  X,
} from 'lucide-react';
import { INTERNSHIPS } from '../data/internships';
import { SITE_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '../data/siteConfig';
import { EmailSubmissionResult, submitApplicationForm } from '../services/integration';
import { useRouter } from '../context/RouterContext';
import { SafeImage } from './SafeImage';

const DEGREE_STREAMS = ['BA', 'BSc', 'B.Com', 'BBA', 'BCA', 'B.Tech', 'Other'];

export function FloatingQuickConnect() {
  const { path, navigate } = useRouter();

  // Desktop starts open with the promo card; mobile starts compact so content is never blocked
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth >= 768;
  });
  const [showQuickForm, setShowQuickForm] = useState(false);

  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [stream, setStream] = useState('');
  const [internship, setInternship] = useState(INTERNSHIPS[0]?.title || 'Data Analytics');

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EmailSubmissionResult | null>(null);

  const hideRegistrationCard = path === '/apply';

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);
    const res = await submitApplicationForm({
      candidateName: name.trim(),
      mobileNumber: mobile.trim(),
      email: email.trim(),
      institution: 'Not specified',
      qualification: stream || 'Not specified',
      interestedProgram: `Internship: ${internship}`,
      preferredMode: 'Online / Hybrid',
      formSource: 'Floating Quick Registration',
      submittedAt: new Date().toISOString(),
    });
    setSubmitting(false);
    setResult(res);
  };

  const resetQuickForm = () => {
    setName('');
    setMobile('');
    setEmail('');
    setStream('');
    setErrorMsg('');
    setResult(null);
    setShowQuickForm(false);
  };

  const fallbackEmailBody = [
    'TRiSIDE Quick Internship Registration',
    `Name: ${name}`,
    `Mobile Number: ${mobile}`,
    `Email: ${email}`,
    `Course / Stream: ${stream || 'Not specified'}`,
    `Interested Internship: ${internship}`,
  ].join('\n');

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-3 max-w-[calc(100vw-2rem)]">
      {/* Floating Internship Registration Box (Positioned Directly Above WhatsApp Icon) */}
      {!hideRegistrationCard && (
        <>
          {isOpen ? (
            <div
              role="region"
              aria-label="Internships Opportunities Quick Registration"
              className="w-[310px] sm:w-[336px] rounded-2xl bg-white border border-teal-700/20 shadow-2xl shadow-navy-950/20 overflow-hidden"
            >
              {/* Distinct TRiSIDE Teal & Geometric Pattern Header */}
              <div className="relative h-28 bg-teal-700 overflow-hidden">
                <SafeImage
                  src={SITE_CONFIG.images.dataAnalytics}
                  alt="TRiSIDE Internships Opportunities"
                  className="w-full h-full object-cover opacity-55"
                />
                {/* Distinct diagonal teal gradient + geometric pattern overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-teal-700/95 via-teal-600/65 to-navy-900/40"
                />
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="triside-floating-grid"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="white"
                        strokeWidth="0.7"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#triside-floating-grid)" />
                </svg>

                {/* Top bar inside header: APPLICATIONS OPEN + Close button */}
                <div className="absolute inset-x-0 top-0 p-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-white/95 text-teal-700 text-[11px] font-bold tracking-wider shadow-sm">
                    APPLICATIONS OPEN
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      setShowQuickForm(false);
                    }}
                    aria-label="Close internship registration box"
                    className="w-8 h-8 rounded-full bg-navy-950/60 hover:bg-navy-950/85 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Subtle geometric TRiSIDE corner ribbon bar */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-teal-500 via-gold-500 to-coral-500"
                />
              </div>

              {/* Card Body with Subtle Editorial Surface */}
              <div className="p-4 bg-gradient-to-b from-white to-teal-50/40">
                {!showQuickForm ? (
                  <div>
                    <div className="flex items-center gap-2 text-navy-900">
                      <GraduationCap className="w-5 h-5 text-teal-700 shrink-0" />
                      <h3 className="font-display text-base font-bold leading-snug">
                        Internships Opportunities
                      </h3>
                    </div>

                    <p className="mt-2 text-sm font-semibold text-teal-700 tracking-tight">
                      BA · BSc · B.Com · BBA · BCA · B.Tech
                    </p>

                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                      Pick your course &amp; domain · UGC-guideline internships
                    </p>

                    <button
                      type="button"
                      onClick={() => setShowQuickForm(true)}
                      className="mt-4 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-navy-900 text-white text-sm font-semibold transition-colors duration-150 cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : result ? (
                  <div className="space-y-3">
                    <div className="flex items-start gap-2.5">
                      {result.delivered ? (
                        <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="font-display text-sm font-bold text-navy-900">
                          {result.delivered ? 'Registration Sent!' : 'Send via Email App'}
                        </p>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {result.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      {!result.delivered && (
                        <a
                          href={buildMailtoUrl(
                            `TRiSIDE Quick Registration: ${internship}`,
                            fallbackEmailBody
                          )}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-teal-700 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          <span>Open Email</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={resetQuickForm}
                        className="flex-1 py-2 px-3 rounded-lg border border-slate-300 text-navy-900 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} noValidate className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold text-navy-900">
                        Quick Registration
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowQuickForm(false)}
                        className="text-xs font-medium text-slate-500 hover:text-navy-900 cursor-pointer"
                      >
                        Back
                      </button>
                    </div>

                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name *"
                      aria-label="Full Name"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="Mobile Number *"
                      aria-label="Mobile Number"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email ID *"
                      aria-label="Email ID"
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={stream}
                        onChange={(e) => setStream(e.target.value)}
                        aria-label="Select Course"
                        className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                      >
                        <option value="">Course</option>
                        {DEGREE_STREAMS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>

                      <select
                        value={internship}
                        onChange={(e) => setInternship(e.target.value)}
                        aria-label="Select Internship Domain"
                        className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                      >
                        {INTERNSHIPS.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {errorMsg && <p className="text-[11px] font-medium text-coral-600">{errorMsg}</p>}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-navy-900 disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Application</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        navigate(`/apply?interest=${encodeURIComponent(`Internship: ${internship}`)}`);
                      }}
                      className="w-full text-center text-[11px] font-medium text-teal-700 hover:text-navy-900 pt-0.5 cursor-pointer"
                    >
                      Need to upload resume? Open full form →
                    </button>
                  </form>
                )}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open Internships Opportunities Registration Box"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-teal-600 hover:bg-navy-900 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-navy-950/15 transition-colors cursor-pointer whitespace-nowrap"
            >
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>Internships Open</span>
            </button>
          )}
        </>
      )}

      {/* Floating WhatsApp Quick Reply Button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with TRiSIDE on WhatsApp (${SITE_CONFIG.whatsappDisplay})`}
        title={`WhatsApp TRiSIDE: ${SITE_CONFIG.whatsappDisplay}`}
        className="inline-flex items-center gap-2.5 h-13 w-13 sm:w-auto sm:px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg shadow-slate-900/15 transition-transform duration-150 hover:-translate-y-0.5 justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
      >
        <svg viewBox="0 0 32 32" className="w-6 h-6 fill-current shrink-0" aria-hidden="true">
          <path d="M16.01 3.2c-7.05 0-12.78 5.73-12.78 12.78 0 2.25.59 4.45 1.71 6.39L3.1 28.8l6.61-1.73a12.75 12.75 0 0 0 6.3 1.66h.01c7.05 0 12.78-5.73 12.78-12.78 0-3.41-1.33-6.62-3.74-9.03a12.7 12.7 0 0 0-9.05-3.72zm0 23.38h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.92 1.03 1.05-3.82-.25-.4a10.58 10.58 0 0 1-1.63-5.66c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.5 1.1 7.5 3.11a10.55 10.55 0 0 1 3.1 7.51c0 5.86-4.76 10.55-10.67 10.55zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.09 1.3 3.3c.16.21 2.25 3.43 5.45 4.81.76.33 1.36.53 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z" />
        </svg>
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
