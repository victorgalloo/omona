import { EmpresaPublica } from '@/components/site/EmpresaPublica';
import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { DATOS, leer, metasDe, type ListaFuentes } from '@/lib/datosMx';
import { fichaDe, type RespuestaEmpresa } from '@/lib/datosMxEmpresa';
import { RFC12 } from '@/lib/datosMxModelo';

// Render por petición: sin Full Route Cache ni entradas ISR de HTML/RSC por RFC.
// El respaldo y RSC consultan el corte vigente, también para retiradas.
export const revalidate = 0;

const leerRfc = (p: string) => {
  try { return decodeURIComponent(p); } catch { return p; }
};
const ruta = (rfc: string) => `/datos/empresa/${encodeURIComponent(rfc)}`;

const datos = cache(async function datos(rfc: string) {
  const [r, fs] = await Promise.all([
    leer<RespuestaEmpresa & { error?: string }>(`/v1/empresa?rfc=${encodeURIComponent(rfc)}&detalle=completo`, 0),
    leer<ListaFuentes>('/v1/fuentes', 0),
  ]);
  const metas = metasDe(fs);
  const cortes = Object.fromEntries(Object.values(metas).map((m) => [m.slug, m.corte]));
  return { r, ficha: r ? fichaDe(rfc, r, cortes) : null };
});

export async function generateMetadata({ params }: { params: { rfc: string } }): Promise<Metadata> {
  const rfc = leerRfc(params.rfc).toUpperCase();
  if (!RFC12.test(rfc)) return { robots: { index: false } };
  const { ficha } = await datos(rfc);
  if (!ficha) return { title: 'Datos MX', robots: { index: false } };
  return {
    title: { absolute: `${ficha.titulo} | Datos MX` },
    description: ficha.descripcion,
    alternates: { canonical: `${DATOS}/empresa/${encodeURIComponent(rfc)}` },
    robots: ficha.indexable ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: { title: ficha.titulo, description: ficha.descripcion, url: `${DATOS}/empresa/${encodeURIComponent(rfc)}`, type: 'article', locale: 'es_MX' },
  };
}

export default async function Page({ params }: { params: { rfc: string } }) {
  const crudo = leerRfc(params.rfc), rfc = crudo.toUpperCase();
  // piso: solo personas morales (RFC de 12). Un RFC de 13 (persona física) no tiene página.
  if (!RFC12.test(rfc)) notFound();
  if (crudo !== rfc) permanentRedirect(ruta(rfc));
  const { r, ficha } = await datos(rfc);
  // Si el Worker no contestó, error (no se guarda en caché) en lugar de un 404 que duraría una semana.
  if (!r) throw new Error(`Datos MX: el Worker no contestó para ${rfc}`);
  if (!ficha) notFound();
  return <EmpresaPublica ficha={ficha} />;
}
