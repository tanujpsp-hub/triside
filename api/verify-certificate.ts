import { SITE_CONFIG } from '../src/data/siteConfig.js';
import {
  lookupCertificateInTable,
  parseCsvRows,
  resolveGoogleSheetEndpoints,
} from '../src/utils/certificateSheet.js';

interface ApiRequest {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => {
    json: (payload: unknown) => void;
  };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60');

  if (req.method && req.method !== 'GET') {
    res.status(405).json({ status: 'INVALID', message: 'Method not allowed.' });
    return;
  }

  const rawParam = req.query?.regNo;
  const regNo = (Array.isArray(rawParam) ? rawParam[0] : rawParam || '').trim().toUpperCase();

  if (!regNo || regNo.length < 4) {
    res.status(400).json({
      status: 'INVALID',
      message: 'Please provide a valid TRiSIDE Registration Number.',
    });
    return;
  }

  const sheetUrl = SITE_CONFIG.integrations.googleSheetUrl;
  const endpoints = resolveGoogleSheetEndpoints(sheetUrl);

  if (!endpoints) {
    res.status(200).json({
      status: 'BACKEND_PENDING',
      query: regNo,
      message:
        'TRiSIDE’s Google Sheet certificate list is not connected yet. Once the Sheet link is added, verification will work automatically.',
    });
    return;
  }

  try {
    const response = await fetch(endpoints.csvUrl, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        Accept: 'text/csv,text/plain;q=0.9,*/*;q=0.8',
      },
    });

    if (!response.ok) {
      throw new Error(`Google Sheet fetch returned HTTP ${response.status}`);
    }

    const csvText = await response.text();

    // Guard against Google returning an HTML login page when Sheet sharing is not set to "Anyone with the link"
    if (csvText.trim().startsWith('<!DOCTYPE html') || csvText.trim().startsWith('<html')) {
      res.status(200).json({
        status: 'BACKEND_PENDING',
        query: regNo,
        message:
          'Unable to read the Google Sheet. Please make sure the Sheet sharing setting is set to "Anyone with the link (Viewer)".',
      });
      return;
    }

    const rows = parseCsvRows(csvText);
    const match = lookupCertificateInTable(rows, regNo);

    res.status(200).json({
      ...match,
      query: regNo,
    });
  } catch {
    res.status(200).json({
      status: 'BACKEND_PENDING',
      query: regNo,
      message:
        'Unable to reach TRiSIDE’s Google Sheet right now. Please try again in a moment or email triside26@gmail.com.',
    });
  }
}
