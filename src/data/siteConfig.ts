/**
 * Centralized TRiSIDE Site Configuration
 * Edit contact details, social URLs, imagery, and future Google Apps Script endpoints here.
 */

export const SITE_CONFIG = {
  brandName: 'TRiSIDE',
  tagline: 'Learn. Build. Serve.',
  founder: 'Dr. Vinika Manglani',
  email: 'triside26@gmail.com',
  /**
   * Official TRiSIDE WhatsApp number (India country code +91)
   */
  whatsappNumber: '917976405713',
  whatsappDisplay: '+91 79764 05713',
  whatsappDefaultMessage:
    'Hello TRiSIDE Team, I would like to enquire about internships and skill development training programs.',
  locationLabel: 'India · Online, Campus & Hybrid Programs',
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_9.01.55_AM_c9474b5c.jpeg',
  msmeLogoUrl: '/assets/aistudio/msme-CAKR4iwK_73585644.png',
  msmeRegistrationNumber: 'UDYAM-RJ-17-0707793',

  /**
   * High-resolution editorial images (replaceable with official TRiSIDE photographs at any time)
   */
  images: {
    hero: '/src/assets/images/hero_indian_students_1796960933776.jpg',
    robotics: '/src/assets/images/robotics_stem_workshop_1796960934573.jpg',
    communication: '/src/assets/images/communication_workshop_1796960937359.jpg',
    creativeStudio: '/src/assets/images/creative_design_studio_1796960936439.jpg',
    certificate: '/src/assets/images/certificate_achievement_1796960936877.jpg',
    dataAnalytics: '/src/assets/images/internship_data_analytics_1796962876018.jpg',
    webBuilder: '/src/assets/images/internship_web_builder_1796962876421.jpg',
    digitalMarketing: '/src/assets/images/internship_digital_marketing_1796962877089.jpg',
    businessSales: '/src/assets/images/internship_business_sales_1796962878170.jpg',
    aiTools: '/src/assets/images/internship_ai_tools_1796962878630.jpg',
    computerLiteracy: '/src/assets/images/training_computer_literacy_1796962879226.jpg',
  },

  /**
   * Replace '#' with official TRiSIDE social channel URLs once published.
   */
  socialLinks: [
    {
      name: 'YouTube',
      href: 'https://www.youtube.com',
      handle: 'TRiSIDE Official (Update URL)',
      configured: false,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com',
      handle: '@triside (Update URL)',
      configured: false,
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com',
      handle: 'TRiSIDE Official (Update URL)',
      configured: false,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com',
      handle: 'TRiSIDE India (Update URL)',
      configured: false,
    },
  ],

  /**
   * Direct Email Delivery & Google Sheet Certificate Verification (Zero Firebase / Zero Database)
   */
  integrations: {
    emailFormEndpoint: 'https://formsubmit.co/ajax/triside26@gmail.com',
    /**
     * Connected TRiSIDE Certificate Verification Google Sheet (Anyone with the link -> Viewer)
     */
    googleSheetUrl:
      'https://docs.google.com/spreadsheets/d/123sX6RsRPPgMxvi5ZEH8duILhT5702pLtNWzUcpnptc/edit?gid=0#gid=0',
    appsScriptCertificateVerifyEndpoint: '',
    googleDriveCertificatesNote:
      'Every issued TRiSIDE certificate carries a unique Registration ID so students, colleges, and employers can confirm authenticity and access the official certificate document anytime.',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMessage);
  if (SITE_CONFIG.whatsappNumber) {
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
  }
  return `https://wa.me/?text=${text}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
