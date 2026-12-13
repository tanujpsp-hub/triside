export interface ParsedCertificateMatch {
  status: 'VALID' | 'INVALID' | 'REVOKED';
  candidateName?: string;
  registrationNumber?: string;
  organizationName?: string;
  trainingName?: string;
  duration?: string;
  issueDate?: string;
  certificatePdfUrl?: string;
  message: string;
}

export interface ResolvedCertificatePdf {
  viewUrl: string;
  previewUrl: string;
  fallbackPreviewUrl?: string;
  downloadUrl: string;
  isImage: boolean;
}

/**
 * Converts a Google Drive share link or direct PDF/image URL into clean view, embedded preview,
 * and direct download URLs for certificate verification.
 * Uses lh3.googleusercontent.com for Google Drive previews to avoid Google Drive's iframe
 * multi-account 404 error (works reliably for both PDF and JPG/PNG certificates).
 */
export function resolveCertificatePdfUrls(rawUrl?: string): ResolvedCertificatePdf | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Match Google Drive file ID from /file/d/<ID>/..., open?id=<ID>, or uc?id=<ID>
  const driveIdMatch =
    trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i) ||
    trimmed.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?[^#]*\bid=([a-zA-Z0-9_-]+)/i);

  if (driveIdMatch) {
    const fileId = driveIdMatch[1];
    return {
      viewUrl: `https://drive.google.com/file/d/${fileId}/view`,
      previewUrl: `https://lh3.googleusercontent.com/d/${fileId}=w1600`,
      fallbackPreviewUrl: `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`,
      downloadUrl: `https://drive.google.com/uc?export=download&id=${fileId}`,
      isImage: true,
    };
  }

  const isDirectImage = /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(trimmed);

  // Relative local PDF/image path (e.g., /certificates/TRISIDE-2026-0001.pdf)
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return {
      viewUrl: trimmed,
      previewUrl: trimmed,
      downloadUrl: trimmed,
      isImage: isDirectImage,
    };
  }

  // Standard HTTPS/HTTP PDF or image URL
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      const safeUrl = parsed.toString();
      return {
        viewUrl: safeUrl,
        previewUrl: safeUrl,
        downloadUrl: safeUrl,
        isImage: isDirectImage,
      };
    }
  } catch {
    return null;
  }

  return null;
}

export interface SheetUrlInfo {
  csvUrl: string;
  gvizUrl?: string;
}

/**
 * Converts a standard Google Sheet share link or published CSV link into
 * fetchable CSV and GViz JSON endpoints.
 */
export function resolveGoogleSheetEndpoints(rawUrl: string): SheetUrlInfo | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Already a published CSV link (File -> Share -> Publish to web -> CSV)
  if (/^https:\/\/docs\.google\.com\/spreadsheets\/d\/e\/[a-zA-Z0-9_-]+\/pub/i.test(trimmed)) {
    const url = new URL(trimmed);
    url.searchParams.set('output', 'csv');
    return { csvUrl: url.toString() };
  }

  // Standard Google Sheets link: https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit...
  const idMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (!idMatch) return null;

  const sheetId = idMatch[1];
  const gidMatch = trimmed.match(/[?#&]gid=(\d+)/);
  const gid = gidMatch ? gidMatch[1] : '';

  const csvUrl = gid
    ? `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`
    : `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv`;

  const gvizUrl = gid
    ? `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&gid=${gid}`
    : `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json`;

  return { csvUrl, gvizUrl };
}

/**
 * RFC-4180 compliant CSV parser handling quoted values, commas inside quotes, and escaped quotes.
 */
export function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  const text = csvText.replace(/^\uFEFF/, '');

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        currentField += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        currentField += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if (char === '\r' && nextChar === '\n') {
      currentRow.push(currentField.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentField = '';
      i += 1;
    } else if (char === '\n' || char === '\r') {
      currentRow.push(currentField.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentField = '';
    } else {
      currentField += char;
    }
  }

  currentRow.push(currentField.trim());
  if (currentRow.some((cell) => cell.length > 0)) {
    rows.push(currentRow);
  }

  return rows;
}

function sanitizeSafeHttpUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function normalizeHeader(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function findColumnIndex(headers: string[], patterns: string[], fallbackIndex: number): number {
  const idx = headers.findIndex((header) => patterns.some((p) => header.includes(p)));
  return idx >= 0 ? idx : fallbackIndex;
}

function findOptionalColumnIndex(headers: string[], patterns: string[]): number {
  return headers.findIndex((header) => patterns.some((p) => header.includes(p)));
}

/**
 * Matches a registration/unique ID against a 2D table of rows (first row = headers).
 */
export function lookupCertificateInTable(
  rows: string[][],
  rawQuery: string
): ParsedCertificateMatch {
  const query = rawQuery.trim().toUpperCase();

  if (rows.length < 2) {
    return {
      status: 'INVALID',
      message: `No matching TRiSIDE certificate record was found for "${query}".`,
    };
  }

  const normalizedHeaders = rows[0].map(normalizeHeader);

  const idCol = findColumnIndex(
    normalizedHeaders,
    ['uniqueid', 'registration', 'regno', 'certid', 'certificateid', 'id'],
    0
  );
  const nameCol = findColumnIndex(
    normalizedHeaders,
    ['studentname', 'candidatename', 'fullname', 'name'],
    1
  );
  const orgCol = findOptionalColumnIndex(normalizedHeaders, [
    'organization',
    'organisation',
    'college',
    'school',
    'institution',
    'institute',
  ]);
  const courseCol = findColumnIndex(
    normalizedHeaders,
    ['course', 'training', 'internship', 'program', 'domain'],
    orgCol >= 0 ? 3 : 2
  );
  const durationCol = findOptionalColumnIndex(normalizedHeaders, ['duration', 'period', 'tenure']);
  const dateCol = findColumnIndex(
    normalizedHeaders,
    ['issuedate', 'date', 'issued', 'completiondate'],
    durationCol >= 0 ? 5 : 3
  );
  const statusCol = findColumnIndex(
    normalizedHeaders,
    ['status', 'state'],
    durationCol >= 0 ? 6 : 4
  );
  const pdfCol = findColumnIndex(
    normalizedHeaders,
    ['pdf', 'drive', 'link', 'url', 'document', 'file'],
    durationCol >= 0 ? 7 : 5
  );

  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i];
    const rowId = (row[idCol] || '').trim().toUpperCase();

    if (rowId && rowId === query) {
      const rawStatus = (row[statusCol] || 'VALID').trim().toUpperCase();
      const candidateName = (row[nameCol] || '').trim();
      const organizationName = orgCol >= 0 ? (row[orgCol] || '').trim() : '';
      const trainingName = (row[courseCol] || '').trim();
      const duration = durationCol >= 0 ? (row[durationCol] || '').trim() : '';
      const issueDate = (row[dateCol] || '').trim();
      const certificatePdfUrl = sanitizeSafeHttpUrl(row[pdfCol]);

      if (rawStatus === 'REVOKED' || rawStatus === 'CANCELLED' || rawStatus === 'WITHDRAWN') {
        return {
          status: 'REVOKED',
          registrationNumber: rowId,
          candidateName: candidateName || undefined,
          organizationName: organizationName || undefined,
          trainingName: trainingName || undefined,
          duration: duration || undefined,
          issueDate: issueDate || undefined,
          message:
            'This certificate was previously issued by TRiSIDE but has been marked as REVOKED.',
        };
      }

      if (rawStatus === 'INVALID' || rawStatus === 'REJECTED') {
        return {
          status: 'INVALID',
          registrationNumber: rowId,
          message: 'This certificate ID is marked as INVALID in TRiSIDE records.',
        };
      }

      return {
        status: 'VALID',
        registrationNumber: rowId,
        candidateName: candidateName || 'Verified Candidate',
        organizationName: organizationName || undefined,
        trainingName: trainingName || 'TRiSIDE Program',
        duration: duration || undefined,
        issueDate: issueDate || 'Issued',
        certificatePdfUrl,
        message: 'Official TRiSIDE certificate verified successfully.',
      };
    }
  }

  return {
    status: 'INVALID',
    message: `No matching certificate was found for "${query}". Please check the ID printed on your certificate and try again.`,
  };
}
