/**
 * robots.txt como texto (10-dic-2026). Antes era `app/robots.ts`, pero el tipo
 * `MetadataRoute.Robots` de Next no admite directivas propias y hacía falta la
 * línea `Content-Signal` (https://contentsignals.org/, draft-romm-aipref-contentsignals).
 *
 * Las reglas son EXACTAMENTE las que generaba robots.ts (mismo orden y mismas
 * mayúsculas que imprimía Next); lo único nuevo es la línea Content-Signal en el
 * grupo `User-Agent: *`, coherente con lo ya declarado: el sitio permite a
 * GPTBot, Google-Extended y los demás rastreadores de IA.
 */
export const dynamic = 'force-static';

const PRIVADAS = [
  '/inbox',
  '/leads',
  '/handoff',
  '/analytics',
  '/calendar',
  '/broadcast',
  '/settings',
  '/test',
  '/tasks',
  '/admin',
  '/onboarding',
  '/login',
  '/signup',
  '/forgot-password',
  '/auth/',
];

const RASTREADORES_IA = ['GPTBot', 'ChatGPT-User', 'Google-Extended', 'PerplexityBot', 'ClaudeBot', 'Applebot-Extended'];

export function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://omona.tech';
  const L: string[] = ['User-Agent: *', 'Allow: /', ...PRIVADAS.map((p) => `Disallow: ${p}`)];
  L.push('Content-Signal: search=yes, ai-input=yes, ai-train=yes', '');
  for (const ua of RASTREADORES_IA) L.push(`User-Agent: ${ua}`, 'Allow: /', '');
  L.push(`Sitemap: ${baseUrl}/sitemap.xml`, `Sitemap: ${baseUrl}/datos/sitemap.xml`, '');
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain' } });
}
