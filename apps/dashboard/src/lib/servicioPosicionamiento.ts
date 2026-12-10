/**
 * La página de servicio del carril «Posicionamiento en Google e IA» (encargo del vigía, 10-dic-2026):
 * /posicionamiento-en-ia ↔ /en/ai-seo-agency, con hreflang recíproco. Aquí solo van las rutas y el texto de la liga
 * (lleva la búsqueda), sin imports: lo usan el verificador, los kits, las notas y el pie sin crear ciclos con el
 * catálogo de `components/site/posicionamientoTextos.ts`, que sí importa de cada producto.
 */
export const POSICIONAMIENTO = {
  es: { href: '/posicionamiento-en-ia', label: 'Posicionamiento en IA y Google para tu negocio' },
  en: { href: '/en/ai-seo-agency', label: 'AI SEO agency for Hispanic-owned businesses' },
} as const;
