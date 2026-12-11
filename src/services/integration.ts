import { SITE_CONFIG } from '../data/siteConfig';

export type CertificateStatus = 'VALID' | 'INVALID' | 'REVOKED' | 'BACKEND_PENDING';

export interface CertificateVerificationResponse {
  status: CertificateStatus;
  query: string;
  candidateName?: string;
  registrationNumber?: string;
  trainingName?: string;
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

/**
 * Certificate Verification Adapter
 * Never returns fabricated certificate records when verification endpoint is not configured.
 */
export async function verifyCertificateRecord(
  rawRegistrationNumber: string
): Promise<CertificateVerificationResponse> {
  const query = rawRegistrationNumber.trim().toUpperCase();

  await new Promise((resolve) => setTimeout(resolve, 450));

  const endpoint = SITE_CONFIG.integrations.appsScriptCertificateVerifyEndpoint;

  if (!endpoint) {
    return {
      status: 'BACKEND_PENDING',
      query,
      message:
        'Live certificate lookup requires connecting TRiSIDE’s Google Sheets & Google Apps Script verification backend. No synthetic or mock result is displayed here.',
    };
  }

  try {
    const res = await fetch(`${endpoint}?regNo=${encodeURIComponent(query)}`, {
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
 * Direct Email Delivery for Applications & Course Registrations (Zero Database)
 * Sends all candidate details and optional resume attachment straight to triside26@gmail.com.
 */
export async function submitApplicationForm(
  payload: ApplicationFormPayload
): Promise<EmailSubmissionResult> {
  const endpoint = SITE_CONFIG.integrations.emailFormEndpoint;

  const formData = new FormData();
  formData.append(
    '_subject',
    `TRiSIDE Application${payload.interestedProgram ? `: ${payload.interestedProgram}` : ''} — ${payload.candidateName}`
  );
  formData.append('_replyto', payload.email);
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');

  formData.append('Form Type', 'Internship / Training Application');
  formData.append('Candidate Name', payload.candidateName);
  formData.append('Mobile Number', payload.mobileNumber);
  formData.append('Email', payload.email);
  formData.append('College / Institution', payload.institution || 'Not specified');
  formData.append('Qualification', payload.qualification || 'Not specified');
  formData.append(
    'Interested Internship or Training',
    payload.interestedProgram || 'Not specified'
  );
  formData.append('Preferred Mode', payload.preferredMode || 'Not specified');
  formData.append('Submitted At', new Date(payload.submittedAt).toLocaleString('en-IN'));

  if (payload.resumeFile) {
    formData.append('attachment', payload.resumeFile, payload.resumeFile.name);
  }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    });

    const data = await res.json().catch(() => ({}));
    const rawMsg = typeof data?.message === 'string' ? data.message : '';
    const isSuccess = res.ok && (data?.success === true || data?.success === 'true');

    if (isSuccess) {
      return {
        delivered: true,
        message: `Your application has been sent directly to ${SITE_CONFIG.email}. Our team will contact you soon.`,
      };
    }

    if (rawMsg.toLowerCase().includes('activat') || rawMsg.toLowerCase().includes('confirm')) {
      return {
        delivered: true,
        needsActivation: true,
        message: `An activation email was sent to ${SITE_CONFIG.email}. Once the TRiSIDE inbox confirms the one-time activation link, all future applications arrive automatically.`,
      };
    }

    return {
      delivered: false,
      message:
        rawMsg ||
        `We could not automatically deliver your email right now. Please click "Send via Email App" or WhatsApp below to reach ${SITE_CONFIG.email} directly.`,
    };
  } catch {
    return {
      delivered: false,
      message: `Unable to reach the email delivery service right now. Please click "Send via Email App" or WhatsApp below to send your application directly to ${SITE_CONFIG.email}.`,
    };
  }
}

/**
 * Direct Email Delivery for Contact Inquiries (Zero Database)
 * Sends all enquiry details directly to triside26@gmail.com.
 */
export async function submitContactForm(
  payload: ContactFormPayload
): Promise<EmailSubmissionResult> {
  const endpoint = SITE_CONFIG.integrations.emailFormEndpoint;

  const formData = new FormData();
  formData.append(
    '_subject',
    `TRiSIDE Inquiry${payload.subject ? `: ${payload.subject}` : ''} — ${payload.name}`
  );
  formData.append('_replyto', payload.email);
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');

  formData.append('Form Type', 'Website Inquiry');
  formData.append('Name', payload.name);
  formData.append('Mobile Number', payload.mobileNumber);
  formData.append('Email', payload.email);
  formData.append('Subject', payload.subject || 'General Inquiry');
  formData.append('Message', payload.message || 'Not specified');
  formData.append('Submitted At', new Date(payload.submittedAt).toLocaleString('en-IN'));

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
    });

    const data = await res.json().catch(() => ({}));
    const rawMsg = typeof data?.message === 'string' ? data.message : '';
    const isSuccess = res.ok && (data?.success === true || data?.success === 'true');

    if (isSuccess) {
      return {
        delivered: true,
        message: `Thank you! Your inquiry has been emailed directly to ${SITE_CONFIG.email}.`,
      };
    }

    if (rawMsg.toLowerCase().includes('activat') || rawMsg.toLowerCase().includes('confirm')) {
      return {
        delivered: true,
        needsActivation: true,
        message: `A one-time activation link has been sent to ${SITE_CONFIG.email}. Once confirmed, all website inquiries will be delivered straight to that inbox.`,
      };
    }

    return {
      delivered: false,
      message:
        rawMsg ||
        `Automatic email delivery encountered an issue. Use the direct Email or WhatsApp buttons below to reach ${SITE_CONFIG.email} right away.`,
    };
  } catch {
    return {
      delivered: false,
      message: `Unable to reach the email delivery service right now. Please click "Send via Email App" or WhatsApp below to contact ${SITE_CONFIG.email} immediately.`,
    };
  }
}
