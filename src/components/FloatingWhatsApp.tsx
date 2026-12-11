import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with TRiSIDE on WhatsApp (${SITE_CONFIG.whatsappDisplay})`}
      title={`WhatsApp TRiSIDE: ${SITE_CONFIG.whatsappDisplay}`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-13 w-13 sm:w-auto sm:px-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg shadow-slate-900/15 transition-transform duration-150 hover:-translate-y-0.5 justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16.01 3.2c-7.05 0-12.78 5.73-12.78 12.78 0 2.25.59 4.45 1.71 6.39L3.1 28.8l6.61-1.73a12.75 12.75 0 0 0 6.3 1.66h.01c7.05 0 12.78-5.73 12.78-12.78 0-3.41-1.33-6.62-3.74-9.03a12.7 12.7 0 0 0-9.05-3.72zm0 23.38h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-3.92 1.03 1.05-3.82-.25-.4a10.58 10.58 0 0 1-1.63-5.66c0-5.85 4.76-10.61 10.62-10.61 2.83 0 5.5 1.1 7.5 3.11a10.55 10.55 0 0 1 3.1 7.51c0 5.86-4.76 10.55-10.67 10.55zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.09 1.3 3.3c.16.21 2.25 3.43 5.45 4.81.76.33 1.36.53 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z" />
      </svg>
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
