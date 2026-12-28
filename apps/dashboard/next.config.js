const fs = require('fs');
const path = require('path');

/**
 * Slugs de las guías GEO retiradas del blog (data/geo/articles). Misma regla
 * que `slugify` en src/lib/geo/articles.ts: si cambias una, cambia la otra.
 */
function guiasGeo() {
  const dir = path.join(__dirname, 'data', 'geo', 'articles');
  if (!fs.existsSync(dir)) return [];
  const slug = (s) =>
    s
      .toLowerCase()
      .replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i')
      .replace(/ó/g, 'o').replace(/ú/g, 'u').replace(/ñ/g, 'n')
      .replace(/[‘’]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .replace(/-{2,}/g, '-');
  const notas = new Set(
    fs.existsSync(path.join(__dirname, 'data', 'notas'))
      ? fs.readdirSync(path.join(__dirname, 'data', 'notas')).map((f) => f.replace(/\.md$/, ''))
      : [],
  );
  return [...new Set(fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => slug(f.replace(/\.md$/, ''))))]
    .filter((s) => s && !notas.has(s));
}

/**
 * Content-Security-Policy del sitio (28-nov-2026). Es el control que el propio
 * verificador de cabeceras de Omona marcaba como brecha en omona.tech.
 *
 * `script-src` lleva 'unsafe-inline' a propósito: el App Router escribe su
 * estado en <script> en línea y la única forma de quitarlo es un nonce por
 * petición desde middleware, que vuelve dinámicas TODAS las páginas (hoy salen
 * de caché). Con esta política el verificador da «aviso», no «ok»; pasar a
 * nonce es una decisión de rendimiento y costo, no un descuido.
 *
 * Orígenes: Google Analytics 4 (gtag) y la baliza de Cloudflare Web Analytics
 * (static.cloudflareinsights.com, la inyecta el proxy de Cloudflare, no este
 * repo: solo se ve en producción) son los únicos scripts de terceros; PostHog
 * sale por /ingest (mismo origen). `connect-src https: wss:` cubre Supabase y
 * la API del panel, cuyas URL viven en variables de entorno.
 */
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'production' ? '' : " 'unsafe-eval'"} https://www.googletagmanager.com https://static.cloudflareinsights.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https: wss:",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  // Reproductor del video de cada nota (components/site/VideoNota.tsx): solo se carga al pulsar.
  "frame-src 'self' https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permite levantar un segundo `next dev` sobre el mismo checkout sin que los
  // dos se peleen por `.next`: dos procesos compartiendo ese directorio se
  // corrompen mutuamente y las rutas empiezan a dar 404.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  reactStrictMode: true,
  ...(process.env.OMONA_EDGE_BUILD === '1' ? {
    webpack(config, { isServer, dev }) {
      // Lo que toda página pinta arriba (sistema, letra, menú y fondo) va en una sola hoja. CssChunkingPlugin, que no se apaga por opción,
      // juntaba ahí estilos de los mapas y todas las páginas los descargaban antes de pintar el titular.
      if (!isServer && !dev) {
        config.plugins = config.plugins.filter((x) => x.constructor.name !== 'CssChunkingPlugin');
        config.optimization.splitChunks.cacheGroups.marco = {
          name: 'marco', chunks: 'all', enforce: true, priority: 100,
          test: (m) => m.type === 'css/mini-extract' && /globals\.css|(Vidrio|Menu|Fondo|Flotante|Lista)\.module\.css|next\/font/.test(m.identifier()),
        };
      }
      config.module.rules.push({test: /\.json$/, include: path.join(__dirname,'data'), enforce: 'pre', loader: path.join(__dirname,'edge/public-json.cjs')});
      return config;
    },
  } : {}),
  poweredByHeader: false,
  // Datos MX (fase B): las páginas de empresa, los listados y /datos/sitemap.xml leen data/datos-mx/empresas del disco.
  experimental: { outputFileTracingIncludes: { '/datos/**': ['./data/datos-mx/empresas/**'] } },
  trailingSlash: false,
  // visitaPublica usa /ingest/i/v0/e y /ingest/s sin barra final, sin cookies
  // ni Referer. Conservar la ruta de assets, sin cargar autocaptura del SDK.
  //
  // A propósito NO se activa skipTrailingSlashRedirect, aunque la documentación
  // de PostHog lo sugiera: es una bandera global que apagaría la redirección de
  // barra final en TODO el sitio, incluidas las landings de /soluciones y el
  // trabajo de GEO. Sin ella queda un salto 308 extra por lote de eventos, que
  // es inofensivo porque un 308 preserva método y cuerpo.
  //
  // Markdown para agentes (10-dic-2026): una página pedida con `Accept: text/markdown` se
  // reescribe a app/md/ (que convierte el HTML de esa misma página, o lee data/notas en el
  // blog). Sin esa cabecera sale el HTML de siempre. Va en `beforeFiles` para ganarle a la
  // página; se excluyen archivos (con punto), /_next, /api, /ingest y la propia /md.
  // Sin middleware: las páginas siguen siendo estáticas.
  async rewrites() {
    const pideMarkdown = [{ type: 'header', key: 'accept', value: '(.*)text/markdown(.*)' }];
    // Datos MX (12-dic-2026): la interfaz para programas sale por omona.tech/datos hacia el Worker de Omona; las
    // páginas (/datos, /datos/fuentes) son de Next. Una búsqueda ?q= se sirve desde /datos/buscar/[q] (ISR por
    // búsqueda). Van antes de las de Markdown para que una petición de programa nunca caiga en /md.
    const DATOS_WORKER = 'https://omona-datos-mx.victor-3aa.workers.dev';
    const conQ = [{ type: 'query', key: 'q', value: '(?<q>.+)' }];
    const datosMx = [
      { source: '/datos', has: conQ, destination: '/datos/buscar/:q' },
      { source: '/en/data', has: conQ, destination: '/en/data/buscar/:q' },
      { source: '/datos/v1/:ruta*', destination: `${DATOS_WORKER}/v1/:ruta*` },
      { source: '/datos/mcp', destination: `${DATOS_WORKER}/mcp` },
      { source: '/datos/openapi.json', destination: `${DATOS_WORKER}/openapi.json` },
      { source: '/datos/llms.txt', destination: `${DATOS_WORKER}/llms.txt` },
      { source: '/datos/avisos', destination: `${DATOS_WORKER}/avisos` },
      { source: '/datos/d/:ruta*', destination: `${DATOS_WORKER}/d/:ruta*` },
    ];
    return {
      beforeFiles: [
        ...datosMx,
        { source: '/', has: pideMarkdown, destination: '/md' },
        { source: '/:ruta((?!_next/|api/|ingest/|mcp(?:/|$)|md/|md$)[^.]+)', has: pideMarkdown, destination: '/md/:ruta' },
      ],
      afterFiles: [
        { source: '/ingest/static/:path*', destination: 'https://us-assets.i.posthog.com/static/:path*' },
        { source: '/ingest/:path*', destination: 'https://us.i.posthog.com/:path*' },
      ],
    };
  },
  // /pricing existía cuando la oferta era autoservicio con dos planes visibles.
  // La página ya no publica cifras, así que la URL mentía sobre su contenido.
  // Redirección permanente para no perder lo que ya esté indexado o enlazado.
  //
  // 22-nov-2026: omona.tech dejó de presentar un producto. Es el laboratorio
  // open source de Victor (PRs, notas, about). Las rutas del producto se
  // retiraron de app/ y aquí responden 301 a la portada (o al blog, las guías
  // GEO de ventas por WhatsApp). El dashboard (/login, /inbox, …) sigue igual.
  async redirects() {
    const aInicio = [
      '/pricing',
      '/demo',
      '/demo/:path*',
      '/recorrido',
      '/recorrido/:path*',
      '/como-trabajamos',
      '/casos-de-uso',
      '/casos-de-uso/:path*',
      '/comparativas',
      '/comparativas/:path*',
      '/soluciones',
      '/soluciones/:path*',
      '/problemas',
      '/problemas/:path*',
      // /servicios volvió a existir el 27-dic-2026: solo sus páginas viejas van al inicio.
      '/servicios/claude-workflow-build',
      '/servicios/pilot-to-production-sprint',
      '/servicios/production-readiness-audit',
      '/servicios/rescue-and-hardening',
      '/servicios/white-label-delivery-partner',
      '/delivery',
      '/delivery/:path*',
      '/aplicar',
    ];
    return [
      { source: '/blog/como-usar-ia-en-whatsapp-para-hacer-lead-scoring-automatico-en-ventas-b2b', destination: '/blog/procesos-comerciales-ia-whatsapp-arquitectura', statusCode: 301 },
      { source: '/problemas', destination: '/comercial-ia', statusCode: 301 },
      { source: '/problemas/:path*', destination: '/comercial-ia', statusCode: 301 },
      { source: '/soluciones', destination: '/comercial-ia', statusCode: 301 },
      { source: '/soluciones/:path*', destination: '/comercial-ia', statusCode: 301 },
      ...aInicio.filter((s) => !s.startsWith('/problemas') && !s.startsWith('/soluciones')).map((source) => ({ source, destination: '/', statusCode: 301 })),
      { source: '/articulos/:path*', destination: '/blog', statusCode: 301 },
      { source: '/blog/pagina/1', destination: '/blog', statusCode: 301 },
      ...guiasGeo().map((slug) => ({ source: `/blog/${slug}`, destination: '/blog', statusCode: 301 })),
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Content-Security-Policy', value: CSP },
        ],
      },
      {
        // Descubrimiento para agentes (RFC 8288 + RFC 9727 §3): la portada apunta al catálogo de
        // API, la descripción OpenAPI, la guía de uso, el manifiesto ARD y /llms.txt. Todo existe.
        source: '/',
        headers: [
          {
            key: 'Link',
            value: [
              '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
              '</openapi.json>; rel="service-desc"; type="application/json"',
              '</.well-known/agent-skills/omona-checkers/SKILL.md>; rel="service-doc"; type="text/markdown"',
              '</llms.txt>; rel="describedby"; type="text/plain"',
              '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json"',
            ].join(', '),
          },
        ],
      },
      {
        // Presentación para inversionistas: liga directa, sin enlazar desde el sitio y fuera de buscadores.
        source: '/deck/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

module.exports = nextConfig;
