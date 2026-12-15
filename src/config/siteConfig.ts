/**
 * Central configuration for contact details, social links, and deployment options.
 * Values can be supplied via Vite environment variables (VITE_*) or edited directly.
 * Never invent profile URLs or contact details—leave blank until real values are ready.
 */

export const siteConfig = {
  brandName: 'SARIM.DEV',
  fullName: 'Muhammad Sarim',
  location: 'Karachi, Pakistan',
  portfolioUrl: 'https://sarimsportfolio.netlify.app',
  githubUrl: 'https://github.com/explorewithsarim',

  // Configurable contact & social placeholders (set via .env or replace empty strings)
  WHATSAPP_NUMBER: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() ?? '',
  EMAIL_ADDRESS: (import.meta.env.VITE_EMAIL_ADDRESS as string | undefined)?.trim() ?? '',
  LINKEDIN_URL: (import.meta.env.VITE_LINKEDIN_URL as string | undefined)?.trim() ?? '',

  // Optional direct PDF path/URL (e.g. '/Muhammad-Sarim-Resume.pdf').
  // When empty, the Resume button opens the built-in printable Resume view (/resume).
  RESUME_URL: (import.meta.env.VITE_RESUME_URL as string | undefined)?.trim() ?? '',

  // Optional real form backend endpoint (e.g. Formspree).
  // The contact form is only rendered when a valid endpoint is configured.
  FORMSPREE_ENDPOINT: (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() ?? '',
} as const;

export function getWhatsAppUrl(prefilledText?: string): string | null {
  const digits = siteConfig.WHATSAPP_NUMBER.replace(/\D/g, '');
  if (!digits) return null;
  const base = `https://wa.me/${digits}`;
  if (!prefilledText) return base;
  return `${base}?text=${encodeURIComponent(prefilledText)}`;
}

export function getMailtoUrl(subject = 'Project Inquiry'): string | null {
  if (!siteConfig.EMAIL_ADDRESS) return null;
  return `mailto:${siteConfig.EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}`;
}
