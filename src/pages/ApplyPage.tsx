import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  MessageCircle,
  Upload,
  X,
} from 'lucide-react';
import { INTERNSHIPS } from '../data/internships';
import { TRAINING_CATEGORIES, getCoursesByCategory } from '../data/training';
import { PROGRAMS } from '../data/programs';
import { SITE_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '../data/siteConfig';
import { EmailSubmissionResult, submitApplicationForm } from '../services/integration';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';

interface FormErrors {
  candidateName?: string;
  mobileNumber?: string;
  email?: string;
  institution?: string;
  qualification?: string;
  interestedProgram?: string;
  preferredMode?: string;
  resume?: string;
}

const QUALIFICATIONS = [
  'Class 10 / 12 Student',
  'Diploma Student / Holder',
  'Pursuing Graduation (UG)',
  'Graduate (BA / BCom / BSc / BBA / BTech / BCA / Other)',
  'Pursuing Post Graduation (PG)',
  'Post Graduate',
  'Working Professional / Career Returnee',
  'Other',
];

const PREFERRED_MODES = ['Online', 'Offline', 'Hybrid (Online + In-Person)'];

export function ApplyPage() {
  const { query, navigate } = useRouter();

  const [candidateName, setCandidateName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [qualification, setQualification] = useState('');
  const [interestedProgram, setInterestedProgram] = useState(() => query.get('interest') || '');
  const [preferredMode, setPreferredMode] = useState('Online');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EmailSubmissionResult | null>(null);

  useEffect(() => {
    const paramInterest = query.get('interest');
    if (paramInterest) {
      setInterestedProgram(paramInterest);
    }
  }, [query]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setResumeFile(null);
      return;
    }

    const allowedExtensions = ['.pdf', '.doc', '.docx'];
    const lowerName = file.name.toLowerCase();
    const isValidExt = allowedExtensions.some((ext) => lowerName.endsWith(ext));

    if (!isValidExt) {
      setErrors((prev) => ({ ...prev, resume: 'Please upload a PDF, DOC, or DOCX file.' }));
      setResumeFile(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, resume: 'Resume file must be 5 MB or smaller.' }));
      setResumeFile(null);
      return;
    }

    setErrors((prev) => ({ ...prev, resume: undefined }));
    setResumeFile(file);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (candidateName.trim().length < 2) next.candidateName = 'Please enter candidate full name.';
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const response = await submitApplicationForm({
      candidateName: candidateName.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim(),
      institution: institution.trim(),
      qualification,
      interestedProgram,
      preferredMode,
      resumeFile,
      submittedAt: new Date().toISOString(),
    });
    setSubmitting(false);
    setResult(response);
  };

  const summaryText = [
    'TRiSIDE Application Summary',
    `Candidate Name: ${candidateName}`,
    `Mobile Number: ${mobileNumber}`,
    `Email: ${email}`,
    `College / Institution: ${institution}`,
    `Qualification: ${qualification}`,
    `Interested Internship / Training: ${interestedProgram}`,
    `Preferred Mode: ${preferredMode}`,
    `Resume Selected: ${resumeFile ? resumeFile.name : 'None (will attach via email)'}`,
  ].join('\n');

  const resetForm = () => {
    setCandidateName('');
    setMobileNumber('');
    setEmail('');
    setInstitution('');
    setQualification('');
    setInterestedProgram('');
    setPreferredMode('Online');
    setResumeFile(null);
    setErrors({});
    setResult(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Admissions & Registrations"
        title="Apply to TRiSIDE"
        subtitle="Complete the application form below for internships, Training Academy courses, or special TRiSIDE programs."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Apply Now' }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {result ? (
            <div className="p-6 sm:p-10 bg-slate-50 border border-slate-200 rounded-2xl space-y-6">
              <div className="flex items-start gap-3.5">
                {result.delivered ? (
                  <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-gold-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <h2 className="font-display text-2xl font-bold text-navy-900">
                    {result.delivered
                      ? result.needsActivation
                        ? 'One-Time Inbox Activation Sent'
                        : 'Application Sent to TRiSIDE'
                      : 'Direct Email Action Needed'}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{result.message}</p>
                </div>
              </div>

              <div className="p-5 bg-white border border-slate-200 rounded-xl">
                <h3 className="font-display text-sm font-bold text-navy-900 mb-3">
                  Application Details ({SITE_CONFIG.email})
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Candidate Name</dt>
                    <dd className="font-medium text-navy-900">{candidateName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Mobile Number</dt>
                    <dd className="font-medium text-navy-900 tabular-nums">{mobileNumber}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Email</dt>
                    <dd className="font-medium text-navy-900 break-all">{email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">College / Institution</dt>
                    <dd className="font-medium text-navy-900">{institution || 'Not specified'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Qualification</dt>
                    <dd className="font-medium text-navy-900">{qualification || 'Not specified'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Preferred Mode</dt>
                    <dd className="font-medium text-navy-900">{preferredMode || 'Not specified'}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Interested Internship or Training</dt>
                    <dd className="font-semibold text-teal-700">
                      {interestedProgram || 'Not specified'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-slate-500">Resume File</dt>
                    <dd className="font-medium text-navy-900">
                      {resumeFile
                        ? `${resumeFile.name} (${Math.max(1, Math.round(resumeFile.size / 1024))} KB)`
                        : 'Not attached'}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {!result.delivered && (
                  <a
                    href={buildMailtoUrl(
                      `TRiSIDE Application${interestedProgram ? `: ${interestedProgram}` : ''}`,
                      summaryText
                    )}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email App</span>
                  </a>
                )}
                <a
                  href={buildWhatsAppUrl(summaryText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Also Share on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-3 text-sm font-medium text-slate-600 hover:text-navy-900 cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-10 bg-slate-50/70 border border-slate-200 rounded-2xl space-y-6"
            >
              <div className="pb-4 border-b border-slate-200">
                <h2 className="font-display text-xl font-bold text-navy-900">
                  Candidate Application Form
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Fields marked with <span className="text-coral-600">*</span> are required.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="apply-name" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Candidate Name <span className="text-coral-600">*</span>
                  </label>
                  <input
                    id="apply-name"
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="Full name as on certificate"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                  />
                  {errors.candidateName && (
                    <p className="mt-1 text-xs text-coral-600">{errors.candidateName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="apply-mobile" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Mobile Number <span className="text-coral-600">*</span>
                  </label>
                  <input
                    id="apply-mobile"
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit WhatsApp / mobile number"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1 text-xs text-coral-600">{errors.mobileNumber}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="apply-email" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Email <span className="text-coral-600">*</span>
                  </label>
                  <input
                    id="apply-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-coral-600">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="apply-institution" className="block text-sm font-medium text-navy-900 mb-1.5">
                    College / Institution
                  </label>
                  <input
                    id="apply-institution"
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="College, university, school, or organization"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="apply-qualification" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Qualification
                  </label>
                  <select
                    id="apply-qualification"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                  >
                    <option value="">Select qualification</option>
                    {QUALIFICATIONS.map((qual) => (
                      <option key={qual} value={qual}>
                        {qual}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="apply-mode" className="block text-sm font-medium text-navy-900 mb-1.5">
                    Preferred Mode
                  </label>
                  <select
                    id="apply-mode"
                    value={preferredMode}
                    onChange={(e) => setPreferredMode(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                  >
                    {PREFERRED_MODES.map((mode) => (
                      <option key={mode} value={mode}>
                        {mode}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="apply-interest" className="block text-sm font-medium text-navy-900 mb-1.5">
                  Interested Internship or Training
                </label>
                <select
                  id="apply-interest"
                  value={interestedProgram}
                  onChange={(e) => setInterestedProgram(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                >
                  <option value="">Choose an internship, training course, or program</option>
                  <optgroup label="Internships">
                    {INTERNSHIPS.map((item) => (
                      <option key={item.id} value={`Internship: ${item.title}`}>
                        Internship: {item.title}
                      </option>
                    ))}
                  </optgroup>
                  {TRAINING_CATEGORIES.map((category) => (
                    <optgroup key={category.id} label={`Training — ${category.name}`}>
                      {getCoursesByCategory(category.id).map((course) => (
                        <option key={course.id} value={`Training: ${course.title}`}>
                          Training: {course.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                  <optgroup label="TRiSIDE Programs">
                    {PROGRAMS.map((program) => (
                      <option key={program.id} value={`Program: ${program.title}`}>
                        Program: {program.title}
                      </option>
                    ))}
                  </optgroup>
                </select>
                {errors.interestedProgram && (
                  <p className="mt-1 text-xs text-coral-600">{errors.interestedProgram}</p>
                )}
              </div>

              {/* Resume Upload */}
              <div>
                <label htmlFor="apply-resume" className="block text-sm font-medium text-navy-900 mb-1.5">
                  Resume Upload <span className="text-slate-400 font-normal">(Optional · PDF, DOC, DOCX up to 5 MB)</span>
                </label>

                {resumeFile ? (
                  <div className="flex items-center justify-between gap-3 p-3.5 bg-white border border-teal-600/40 rounded-lg">
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="w-5 h-5 text-teal-700 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-navy-900 truncate">
                          {resumeFile.name}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          {Math.max(1, Math.round(resumeFile.size / 1024))} KB
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setResumeFile(null)}
                      aria-label="Remove resume file"
                      className="p-2 text-slate-500 hover:text-coral-600 rounded-md cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="apply-resume"
                    className="flex flex-col items-center justify-center p-6 bg-white border border-dashed border-slate-300 rounded-xl hover:border-teal-600 transition-colors cursor-pointer text-center"
                  >
                    <Upload className="w-5 h-5 text-teal-700 mb-2" />
                    <span className="text-sm font-medium text-navy-900">
                      Tap or click to choose resume file
                    </span>
                    <span className="text-xs text-slate-500 mt-1">
                      PDF, DOC, or DOCX · Maximum 5 MB
                    </span>
                    <input
                      id="apply-resume"
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                )}
                {errors.resume && <p className="mt-1 text-xs text-coral-600">{errors.resume}</p>}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit Application</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/internships')}
                  className="text-xs font-medium text-slate-500 hover:text-navy-900 cursor-pointer"
                >
                  Need to review internship details first?
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
