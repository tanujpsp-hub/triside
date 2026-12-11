import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SITE_CONFIG, buildMailtoUrl, buildWhatsAppUrl } from '../data/siteConfig';
import { EmailSubmissionResult, submitContactForm } from '../services/integration';
import { useRouter } from '../context/RouterContext';
import { PageHeader } from '../components/PageHeader';

interface ContactErrors {
  name?: string;
  mobileNumber?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const { query, navigate } = useRouter();

  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(() => query.get('subject') || '');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EmailSubmissionResult | null>(null);

  useEffect(() => {
    const paramSubject = query.get('subject');
    if (paramSubject) setSubject(paramSubject);
  }, [query]);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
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
    const res = await submitContactForm({
      name: name.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    });
    setSubmitting(false);
    setResult(res);
  };

  const formattedBody = `Name: ${name}\nMobile: ${mobileNumber}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`;

  const resetForm = () => {
    setName('');
    setMobileNumber('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
    setResult(null);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact TRiSIDE"
        subtitle="Have questions about upcoming internship cohorts, training batches, college workshops, or certificate verification? Reach out to our team directly."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Form Column */}
            <div className="lg:col-span-7">
              {result ? (
                <div className="p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-2xl space-y-5">
                  <div className="flex items-start gap-3">
                    {result.delivered ? (
                      <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-gold-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <h2 className="font-display text-xl font-bold text-navy-900">
                        {result.delivered
                          ? result.needsActivation
                            ? 'One-Time Inbox Activation Sent'
                            : 'Enquiry Sent to TRiSIDE'
                          : 'Direct Email Action Needed'}
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                        {result.message}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-white border border-slate-200 rounded-xl text-xs text-slate-700 space-y-1.5">
                    <p>
                      <strong>Name:</strong> {name}
                    </p>
                    <p>
                      <strong>Mobile:</strong> {mobileNumber}
                    </p>
                    <p>
                      <strong>Email:</strong> {email}
                    </p>
                    {subject && (
                      <p>
                        <strong>Subject:</strong> {subject}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {!result.delivered && (
                      <a
                        href={buildMailtoUrl(subject || 'TRiSIDE Enquiry', formattedBody)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send via Email App</span>
                      </a>
                    )}
                    <a
                      href={buildWhatsAppUrl(formattedBody)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Also Chat on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-navy-900 cursor-pointer"
                    >
                      Write another message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-6 sm:p-8 bg-slate-50/70 border border-slate-200 rounded-2xl space-y-5"
                >
                  <div>
                    <h2 className="font-display text-xl font-bold text-navy-900">
                      Send an Enquiry
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Fill out the form below for student, parent, or institutional queries.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Name <span className="text-coral-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-coral-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-mobile" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Mobile Number <span className="text-coral-600">*</span>
                      </label>
                      <input
                        id="contact-mobile"
                        type="tel"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1 text-xs text-coral-600">{errors.mobileNumber}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Email <span className="text-coral-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-coral-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-sm font-medium text-navy-900 mb-1.5">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g., College Workshop Enquiry"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-navy-900 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your question or programme requirement..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-navy-900 focus:border-teal-600 focus:outline-none resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-navy-900 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Enquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Direct Contact Channels Column */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-8 bg-white border border-slate-200 rounded-2xl space-y-6">
                <div>
                  <h2 className="font-display text-lg font-bold text-navy-900">
                    Direct Contact Channels
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Prefer contacting us directly? Use email or WhatsApp below.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                      <Mail className="w-4 h-4 text-teal-700" />
                      <span>Official Email</span>
                    </div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="block mt-1.5 text-sm font-medium text-teal-700 hover:text-navy-900 break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                    <p className="text-xs text-slate-500 mt-1">
                      For student enquiries, college workshops, and institutional correspondence.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-navy-900">
                      <MessageCircle className="w-4 h-4 text-teal-700" />
                      <span>WhatsApp Enquiry</span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-teal-700 tabular-nums">
                      {SITE_CONFIG.whatsappDisplay}
                    </p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Start a quick WhatsApp chat with TRiSIDE directly.
                    </p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700 transition-colors"
                    >
                      <span>Chat on WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-2 text-sm">
                  <p className="font-semibold text-navy-900">Quick Actions</p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('/apply')}
                      className="text-xs font-semibold text-teal-700 hover:text-navy-900 cursor-pointer"
                    >
                      Go to Application Form →
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/verify')}
                      className="text-xs font-semibold text-slate-600 hover:text-navy-900 cursor-pointer"
                    >
                      Verify a Certificate →
                    </button>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
