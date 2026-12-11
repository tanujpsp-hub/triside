export interface ParsedCertificateMatch {
  status: 'VALID' | 'INVALID' | 'REVOKED';
  candidateName?: string;
  registrationNumber?: string;
  trainingName?: string;
  issueDate?: string;
  certificatePdfUrl?: string;
  message: string;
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
  const courseCol = findColumnIndex(
    normalizedHeaders,
    ['course', 'training', 'internship', 'program', 'domain'],
    2
  );
  const dateCol = findColumnIndex(
    normalizedHeaders,
    ['issuedate', 'date', 'issued', 'completiondate'],
    3
  );
  const statusCol = findColumnIndex(normalizedHeaders, ['status', 'state'], 4);
  const pdfCol = findColumnIndex(
    normalizedHeaders,
    ['pdf', 'drive', 'link', 'url', 'certificate'],
    5
  );

  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i];
    const rowId = (row[idCol] || '').trim().toUpperCase();

    if (rowId && rowId === query) {
      const rawStatus = (row[statusCol] || 'VALID').trim().toUpperCase();
      const candidateName = (row[nameCol] || '').trim();
      const trainingName = (row[courseCol] || '').trim();
      const issueDate = (row[dateCol] || '').trim();
      const certificatePdfUrl = sanitizeSafeHttpUrl(row[pdfCol]);

      if (rawStatus === 'REVOKED' || rawStatus === 'CANCELLED' || rawStatus === 'WITHDRAWN') {
        return {
          status: 'REVOKED',
          registrationNumber: rowId,
          candidateName: candidateName || undefined,
          trainingName: trainingName || undefined,
          issueDate: issueDate || undefined,
          message:
            'This certificate was previously issued by TRiSIDE but has been marked as REVOKED.',
        };
      }

      if (rawStatus === 'INVALID') {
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
        trainingName: trainingName || 'TRiSIDE Program',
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
