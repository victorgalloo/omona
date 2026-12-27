import type { Grupo, Pagina } from './secciones';

/**
 * El menú de las páginas en inglés: la misma interfaz que `secciones.ts`, con rótulos y ligas en inglés. Página nueva en inglés = un
 * renglón aquí. Lo que solo existe en español (la portada, /servicios, el globo, los cursos) no se lista.
 */
export const DIRECTAS_EN: Pagina[] = [
  { href: '/en/security', label: 'Security' },
  { href: '/en/commercial-ai', label: 'AI agents' },
  { href: '/en/data', label: 'Datos MX' },
  { href: '/blog', label: 'Blog' },
];

export const GRUPOS_EN: Grupo[] = [
  {
    titulo: 'Security',
    paginas: [
      { href: '/en/security', label: 'Cybersecurity' },
      { href: '/en/security/authorization', label: 'Authorize a review' },
      { href: '/en/ecommerce-security', label: 'Online store alarm' },
      { href: '/en/dmarc-spf-checker', label: 'SPF and DMARC checker' },
      { href: '/en/spf-record-checker', label: 'SPF record checker' },
      { href: '/en/security-headers-checker', label: 'Security headers checker' },
      { href: '/en/wire-fraud-protection-kit', label: 'Wire fraud protection kit' },
    ],
  },
  {
    titulo: 'Agents',
    paginas: [
      { href: '/en/commercial-ai', label: 'Commercial + AI' },
      { href: '/en/ai-implementation-services', label: 'AI implementation' },
      { href: '/en/commercial-ai/contractors', label: 'Answering service for contractors' },
      { href: '/en/commercial-ai/insurance-agencies', label: 'Answering service for insurance and taxes' },
      { href: '/en/quote-follow-up-agent', label: 'Quote follow-up agent' },
      { href: '/en/google-my-business-management', label: 'Google profile agent' },
      { href: '/en/invoice-reminder-agent', label: 'Invoice reminder agent' },
      { href: '/en/ai-marketing-agent', label: 'Ads agent' },
      { href: '/en/small-business-marketing-plan', label: 'Marketing and content agent' },
      { href: '/en/hvac-maintenance-agreement', label: 'Maintenance plan agent' },
      { href: '/en/how-to-get-cleaning-contracts', label: 'Cleaning contracts agent' },
      { href: '/en/tax-organizer-agent', label: 'Tax documents agent' },
    ],
  },
  {
    titulo: 'Free tools',
    paginas: [
      { href: '/en/security#diagnostico', label: 'Check your business' },
      { href: '/en/ai-visibility-checker', label: 'AI visibility checker' },
      { href: '/en/speed-to-lead-checker', label: 'Speed-to-lead diagnostic' },
      { href: '/en/voicemail-greeting-generator', label: 'Voicemail greeting' },
      { href: '/en/appointment-reminder-template', label: 'Appointment reminder' },
    ],
  },
  {
    titulo: 'Google and Yelp',
    paginas: [
      { href: '/en/google-my-business-verification', label: 'Google verification' },
      { href: '/en/suspended-google-business-profile', label: 'Suspended profile' },
      { href: '/en/change-business-address-on-google', label: 'Address change on Google' },
      { href: '/en/how-to-remove-google-reviews', label: 'Fake Google review' },
      { href: '/en/how-to-remove-yelp-review', label: 'Yelp review' },
      { href: '/en/bing-places-listing-kit', label: 'Bing, Apple and Yelp listing kit' },
    ],
  },
  {
    titulo: 'Kits and services',
    paginas: [
      { href: '/en/ai-seo-agency', label: 'AI and Google SEO' },
      { href: '/en/ai-visibility-fix-kit', label: 'AI visibility kit' },
      { href: '/en/roofing-seo-kit', label: 'Roofing SEO kit' },
      { href: '/en/whatsapp-business-kit', label: 'WhatsApp Business kit' },
      { href: '/en/google-ads-audit', label: 'Ads audit' },
      { href: '/en/monthly-bookkeeping-services', label: 'Monthly bookkeeping in Spanish' },
    ],
  },
  {
    titulo: 'Datos MX',
    paginas: [
      { href: '/en/data', label: 'Mexico company lookup' },
      { href: '/en/volkswagen-plants-silao-puebla', label: 'Volkswagen in Silao and Puebla' },
      { href: '/en/showroom', label: 'Showroom' },
    ],
  },
  {
    titulo: 'Who’s behind',
    paginas: [
      { href: '/about', label: 'About Victor Gallo' },
      { href: '/en/case-studies', label: 'Case studies' },
      { href: '/en/case-studies/superleads', label: 'SuperLeads case' },
      { href: '/en/knowledge', label: 'Knowledge base' },
      { href: '/en/open-source', label: 'Open source' },
      { href: 'mailto:victor@omona.tech?subject=Agendar%20revisi%C3%B3n%20de%20arquitectura%20y%20agentes%20IA%20%E2%80%94%20Omona', label: 'Book review' },
    ],
  },
];
