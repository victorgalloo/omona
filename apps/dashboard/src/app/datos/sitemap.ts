import type { MetadataRoute } from 'next';
import { POR_PAGINA_LISTA, listas, tanda } from '@/lib/datosMxTanda';

// /datos/sitemap.xml: la primera tanda de páginas de empresa (≤ 10,000, las de más hechos) y los listados. Crece por
// tandas (agentes/abrir/b/generar.py): un dominio joven con cientos de miles de páginas nuevas en un día se lee como
// contenido en masa.
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://omona.tech';
  const t = tanda();
  const out: MetadataRoute.Sitemap = [{ url: `${base}/datos/listas`, changeFrequency: 'weekly', priority: 0.7 }];
  for (const l of listas()) {
    const n = Math.ceil(l.rfcs.length / POR_PAGINA_LISTA);
    for (let k = 1; k <= n; k++) out.push({ url: `${base}/datos/listas/${l.clave}${k > 1 ? `/${k}` : ''}`, changeFrequency: 'weekly', priority: 0.5 });
  }
  for (const [rfc, x] of Object.entries(t)) out.push({ url: `${base}/datos/empresa/${encodeURIComponent(rfc)}`, lastModified: x.c, changeFrequency: 'monthly', priority: 0.4 });
  return out;
}
