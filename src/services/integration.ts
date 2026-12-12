import { SITE_CONFIG } from '../data/siteConfig';
import {
  lookupCertificateInTable,
  resolveGoogleSheetEndpoints,
} from '../utils/certificateSheet';

export type CertificateStatus = 'VALID' | 'INVALID' | 'REVOKED' | 'BACKEND_PENDING';

export interface CertificateVerificationResponse {
  status: CertificateStatus;
  query: string;
  candidateName?: string;
  registrationNumber?: string;
  organizationName?: string;
  trainingName?: string;
  duration?: string;
  issueDate?: string;
  certificatePdfUrl?: string;
  message: string;
}

export interface ApplicationFormPayload {
  candidateName: string;
  mobileNumber: string;
  email: string;
  institution: string;
  qualification: string;
  interestedProgram: string;
  preferredMode: string;
  formSource?: string;
  resumeFile?: File | null;
  submittedAt: string;
}

export interface ContactFormPayload {
  name: string;
  mobileNumber: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

export interface EmailSubmissionResult {
  delivered: boolean;
  needsActivation?: boolean;
  message: string;
}

async function dispatchToFormSubmit(
  fields: Record<string, string>,
  attachment?: File | null
): Promise<EmailSubmissionResult> {
  const endpoint = SITE_CONFIG.integrations.emailFormEndpoint;

  try {
    let res: Response;

    if (attachment) {
      const formData = new FormData();
      Object.entries(fields).forEach(([key, value]) => {
        formData.append(key, value);
      });
      formData.append('attachment', attachment, attachment.name);

      res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });
    } else {
      res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(fields),
      });
    }

    const data = await res.json().catch(() => ({}));
    const rawMsg = typeof data?.message === 'string' ? data.message : '';
    const lowerMsg = rawMsg.toLowerCase();

    if (lowerMsg.includes('activat') || lowerMsg.includes('confirm')) {
      return {
        delivered: false,
        needsActivation: true,
        message: `FormSubmit requires one-time activation for this domain (${window.location.origin}). Check ${SITE_CONFIG.email} (including Spam) and click the activation link, or send directly via Email App below.`,
      };
    }

    const isSuccess = res.ok && (data?.success === true || data?.success === 'true');
    if (isSuccess) {
      return {
        delivered: true,
        message: `Sent directly to ${SITE_CONFIG.email}. Please check your Inbox (or Spam folder if testing for the first time).`,
      };
    }

    return {
      delivered: false,
      message:
        rawMsg ||
        `Email service did not confirm delivery. Please click "Open Email" below to send directly to ${SITE_CONFIG.email}.`,
    };
  } catch {
    return {
      delivered: false,
      message: `Unable to reach the email delivery service right now. Please click "Open Email" or WhatsApp below to reach ${SITE_CONFIG.email} directly.`,
    };
  }
}

function parseGvizJsonToTable(rawText: string): string[][] | null {
  const startIdx = rawText.indexOf('{');
  const endIdx = rawText.lastIndexOf('}');
  if (startIdx === -1 || endIdx <= startIdx) return null;

  const parsed = JSON.parse(rawText.slice(startIdx, endIdx + 1));
  const table = parsed?.table;
  if (!table || !Array.isArray(table.cols) || !Array.isArray(table.rows)) return null;

  const headers: string[] = table.cols.map((col: { label?: string; id?: string }) =>
    String(col?.label || col?.id || '').trim()
  );

  const dataRows: string[][] = table.rows.map(
    (row: { c?: Array<{ v?: unknown; f?: string } | null> }) =>
      (row.c || []).map((cell) => {
        if (!cell) return '';
        if (typeof cell.f === 'string' && cell.f.trim()) return cell.f.trim();
        if (cell.v === null || cell.v === undefined) return '';
        return String(cell.v).trim();
      })
  );

  const hasHeaderLabels = headers.some((h) => h.length > 0);
  return hasHeaderLabels ? [headers, ...dataRows] : dataRows;
}

/**
 * Certificate Verification Adapter
 * Reads directly from TRiSIDE's Google Sheet (no Firebase or Apps Script required).
 * Never returns fabricated certificate records when the Sheet link is not configured.
 */
export async function verifyCertificateRecord(
  rawRegistrationNumber: string
): Promise<CertificateVerificationResponse> {
  const query = rawRegistrationNumber.trim().toUpperCase();

  await new Promise((resolve) => setTimeout(resolve, 350));

  const googleSheetUrl = SITE_CONFIG.integrations.googleSheetUrl.trim();
  const appsScriptEndpoint = SITE_CONFIG.integrations.appsScriptCertificateVerifyEndpoint.trim();

  if (!googleSheetUrl && !appsScriptEndpoint) {
    return {
      status: 'BACKEND_PENDING',
      query,
      message:
        'Live certificate lookup will activate as soon as TRiSIDE’s Google Sheet link is connected. No synthetic or mock result is displayed here.',
    };
  }

  // Primary simple path: Google Sheet (via Vercel /api/verify-certificate with client GViz fallback)
  if (googleSheetUrl) {
    try {
      const apiRes = await fetch(`/api/verify-certificate?regNo=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      const contentType = apiRes.headers.get('content-type') || '';
      if (apiRes.ok && contentType.includes('application/json')) {
        const data = await apiRes.json();
        return {
          status: data.status || 'INVALID',
          query,
          candidateName: data.candidateName,
          registrationNumber: data.registrationNumber || query,
          organizationName: data.organizationName,
          trainingName: data.trainingName,
          duration: data.duration,
          issueDate: data.issueDate,
          certificatePdfUrl: data.certificatePdfUrl,
          message: data.message || 'Verification response received.',
        };
      }
    } catch {
      // Fall through to direct browser Google Sheet read for static previews
    }

    const endpoints = resolveGoogleSheetEndpoints(googleSheetUrl);
    if (endpoints?.gvizUrl) {
      try {
        const gvizRes = await fetch(endpoints.gvizUrl, { method: 'GET' });
        if (gvizRes.ok) {
          const text = await gvizRes.text();
          const rows = parseGvizJsonToTable(text);
          if (rows) {
            const match = lookupCertificateInTable(rows, query);
            return {
              ...match,
              query,
            };
          }
        }
      } catch {
        // Fall through to error message below
      }
    }

    return {
      status: 'BACKEND_PENDING',
      query,
      message:
        'Unable to reach TRiSIDE’s certificate registry right now. Please try again in a moment or email triside26@gmail.com for manual confirmation.',
    };
  }

  // Optional legacy path: Google Apps Script endpoint
  try {
    const res = await fetch(`${appsScriptEndpoint}?regNo=${encodeURIComponent(query)}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) {
      throw new Error('Verification service unavailable');
    }
    const data = await res.json();
    return {
      status: data.status || 'INVALID',
      query,
      candidateName: data.candidateName,
      registrationNumber: data.registrationNumber || query,
      trainingName: data.trainingName,
      issueDate: data.issueDate,
      certificatePdfUrl: data.certificatePdfUrl,
      message: data.message || 'Verification response received.',
    };
  } catch {
    return {
      status: 'BACKEND_PENDING',
      query,
      message:
        'Unable to reach the live verification server right now. Please try again later or email triside26@gmail.com for manual confirmation.',
    };
  }
}

/**
 * Direct Email Delivery for Applications & Floating Quick Registrations (Zero Database)
 * Uses JSON for text-only submissions and FormData when a resume attachment is included.
 */
export async function submitApplicationForm(
  payload: ApplicationFormPayload
): Promise<EmailSubmissionResult> {
  const sourceLabel = payload.formSource || 'Internship / Training Application';
  const programLabel = payload.interestedProgram || 'General Registration';

  const fields: Record<string, string> = {
    _subject: `TRiSIDE ${sourceLabel} - ${payload.candidateName} (${programLabel})`,
    _template: 'table',
    _captcha: 'false',
    name: payload.candidateName,
    email: payload.email,
    mobile_number: payload.mobileNumber,
    form_source: sourceLabel,
    interested_program: programLabel,
    course_or_qualification: payload.qualification || 'Not specified',
    college_or_institution: payload.institution || 'Not specified',
    preferred_mode: payload.preferredMode || 'Not specified',
    submitted_at: new Date(payload.submittedAt).toLocaleString('en-IN'),
  };

  return dispatchToFormSubmit(fields, payload.resumeFile);
}

/**
 * Direct Email Delivery for Contact Inquiries (Zero Database)
 */
export async function submitContactForm(
  payload: ContactFormPayload
): Promise<EmailSubmissionResult> {
  const fields: Record<string, string> = {
    _subject: `TRiSIDE Website Inquiry - ${payload.subject || payload.name}`,
    _template: 'table',
    _captcha: 'false',
    name: payload.name,
    email: payload.email,
    mobile_number: payload.mobileNumber,
    subject: payload.subject || 'General Inquiry',
    message: payload.message || 'Not specified',
    submitted_at: new Date(payload.submittedAt).toLocaleString('en-IN'),
  };

  return dispatchToFormSubmit(fields);
}
