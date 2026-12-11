import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  Info,
  Loader2,
  QrCode,
  Search,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import {
  CertificateVerificationResponse,
  verifyCertificateRecord,
} from '../services/integration';
import { SITE_CONFIG } from '../data/siteConfig';
import { PageHeader } from '../components/PageHeader';
import { useRouter } from '../context/RouterContext';

export function VerifyCertificatePage() {
  const { navigate } = useRouter();
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [validationError, setValidationError] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CertificateVerificationResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = registrationNumber.trim();
    if (!cleaned) {
      setValidationError('Please enter a TRiSIDE Registration Number to check.');
      setResult(null);
      return;
    }
    if (cleaned.length < 4) {
      setValidationError('Registration Number appears too short. Please check your certificate.');
      setResult(null);
      return;
    }

    setValidationError('');
    setLoading(true);
    setResult(null);
    const response = await verifyCertificateRecord(cleaned);
    setLoading(false);
    setResult(response);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Credential Verification"
        title="Verify Your TRiSIDE Certificate"
        subtitle="Confirm the authenticity of a TRiSIDE training or internship certificate using its unique Registration Number or by scanning the certificate’s Google Drive QR code."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Verify Certificate' }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Verification Input Card */}
          <div className="p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-2xl">
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="reg-number"
                  className="block text-sm font-semibold text-navy-900 mb-2"
                >
                  Certificate Registration Number
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="reg-number"
                      type="text"
                      value={registrationNumber}
                      onChange={(e) => {
                        setRegistrationNumber(e.target.value);
                        if (validationError) setValidationError('');
                      }}
                      placeholder="e.g., TRISIDE-2026-0001"
                      className="w-full pl-10 pr-4 py-3 text-sm font-mono uppercase tracking-wide bg-white border border-slate-300 rounded-lg text-navy-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Checking...</span>
                      </>
                    ) : (
                      <span>Verify Certificate</span>
                    )}
                  </button>
                </div>
                {validationError && (
                  <p role="alert" className="mt-2 text-xs font-medium text-coral-600">
                    {validationError}
                  </p>
                )}
              </div>

              <p className="text-xs text-slate-500">
                Enter the exact Registration Number printed at the bottom of your TRiSIDE
                certificate.
              </p>
            </form>

            {/* Verification Result Area */}
            <div className="mt-6 pt-6 border-t border-slate-200">
              {!result && !loading && (
                <div className="flex items-start gap-3 text-sm text-slate-600">
                  <Info className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-navy-900">Live Backend Integration Notice</p>
                    <p className="mt-1 leading-relaxed">
                      This verification portal is structured for direct connection to TRiSIDE’s
                      Google Sheets, Google Apps Script, and Google Drive certificate registry.
                      Live lookup activates once the official backend endpoint is connected.
                    </p>
                  </div>
                </div>
              )}

              {loading && (
                <div className="py-6 flex items-center justify-center gap-3 text-sm text-slate-600">
                  <Loader2 className="w-5 h-5 text-teal-700 animate-spin" />
                  <span>Checking TRiSIDE certificate registry...</span>
                </div>
              )}

              {result && result.status === 'BACKEND_PENDING' && (
                <div
                  role="status"
                  className="p-5 bg-white border border-slate-300 rounded-xl space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-navy-900">
                    <AlertCircle className="w-5 h-5 text-gold-600 shrink-0" />
                    <span className="font-display font-bold text-base">
                      Backend Integration Required for Live Verification
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Query received for{' '}
                    <span className="font-mono font-semibold text-navy-900 tabular-nums">
                      {result.query}
                    </span>
                    . {result.message}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `Certificate Verification Request: ${result.query}`
                      )}`}
                      className="font-semibold text-teal-700 hover:text-navy-900 underline underline-offset-2"
                    >
                      Request manual verification via {SITE_CONFIG.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => navigate('/contact')}
                      className="font-semibold text-slate-600 hover:text-navy-900 cursor-pointer"
                    >
                      Contact TRiSIDE Team →
                    </button>
                  </div>
                </div>
              )}

              {result && result.status === 'VALID' && (
                <div
                  role="status"
                  className="p-6 bg-white border border-teal-600/40 rounded-xl space-y-4"
                >
                  <div className="flex items-center gap-2.5 text-teal-700">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span className="font-display font-bold text-base">
                      Status: VALID Certificate
                    </span>
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pt-2 border-t border-slate-100">
                    <div>
                      <dt className="text-xs text-slate-500">Candidate Name</dt>
                      <dd className="font-semibold text-navy-900 mt-0.5">
                        {result.candidateName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Registration Number</dt>
                      <dd className="font-mono font-semibold text-navy-900 tabular-nums mt-0.5">
                        {result.registrationNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Training / Internship Name</dt>
                      <dd className="font-semibold text-navy-900 mt-0.5">{result.trainingName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Issue Date</dt>
                      <dd className="font-medium text-navy-900 tabular-nums mt-0.5">
                        {result.issueDate}
                      </dd>
                    </div>
                  </dl>
                  {result.certificatePdfUrl && (
                    <div className="pt-2">
                      <a
                        href={result.certificatePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-navy-900 text-white text-xs font-semibold hover:bg-teal-700 transition-colors"
                      >
                        <span>Open Official Certificate PDF</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              )}

              {result && result.status === 'INVALID' && (
                <div role="status" className="p-5 bg-white border border-coral-500/40 rounded-xl">
                  <div className="flex items-center gap-2.5 text-coral-600">
                    <XCircle className="w-5 h-5 shrink-0" />
                    <span className="font-display font-bold text-base">Status: INVALID</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{result.message}</p>
                </div>
              )}

              {result && result.status === 'REVOKED' && (
                <div role="status" className="p-5 bg-white border border-gold-500/50 rounded-xl">
                  <div className="flex items-center gap-2.5 text-gold-600">
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <span className="font-display font-bold text-base">Status: REVOKED</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{result.message}</p>
                </div>
              )}
            </div>
          </div>

          {/* Official Verification Statuses & Record Schema Reference */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="w-5 h-5 text-teal-700" />
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Official Verification Statuses
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Once live verification is connected, every lookup returns one of three transparent
                statuses:
              </p>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-700 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-navy-900">VALID</span>
                    <span className="text-slate-600">
                      {' '}
                      — Matches an issued TRiSIDE record and displays Candidate Name, Registration
                      Number, Training Name, Issue Date, and Official Certificate PDF link.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-coral-600 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-navy-900">INVALID</span>
                    <span className="text-slate-600">
                      {' '}
                      — No matching Registration Number found in the official TRiSIDE registry.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-gold-600 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold text-navy-900">REVOKED</span>
                    <span className="text-slate-600">
                      {' '}
                      — Certificate was previously issued but has been formally withdrawn.
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-4">
              <div className="flex items-center gap-2.5">
                <QrCode className="w-5 h-5 text-teal-700" />
                <h2 className="font-display text-lg font-bold text-navy-900">
                  Direct QR Code Verification
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                {SITE_CONFIG.integrations.googleDriveCertificatesNote}
              </p>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-2">
                <p className="font-semibold text-navy-900">Valid Certificate Record Fields:</p>
                <div className="grid grid-cols-2 gap-y-1.5 gap-x-4">
                  <span>• Candidate Name</span>
                  <span>• Registration Number</span>
                  <span>• Training Name</span>
                  <span>• Issue Date</span>
                  <span className="col-span-2">• Direct Google Drive Certificate PDF Link</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
