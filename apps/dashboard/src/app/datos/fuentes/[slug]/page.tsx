import { notFound } from 'next/navigation';
import { FuentePage, fuenteMetadata } from '@/components/site/DatosFuentes';
import lista from '../../../../../data/datos-mx/fuentes.json';

// ISR: cada fuente se pinta la primera vez que alguien (o Google) la pide y queda una semana en caché. No se
// pre-pintan en el build: 85 lecturas seguidas al Worker toparían su límite por minuto.
export const revalidate = 604800;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}
export function generateMetadata({ params }: { params: { slug: string } }) {
  return fuenteMetadata(params.slug);
}

export default async function Page({ params }: { params: { slug: string } }) {
  if (!/^[a-z0-9-]{2,80}$/.test(params.slug)) notFound();
  const p = await FuentePage({ slug: params.slug });
  // Si el Worker no contestó, error (no se guarda en caché) en lugar de un 404 que duraría una semana.
  if (!p && (lista.slugs as string[]).includes(params.slug)) throw new Error(`Datos MX: el Worker no contestó para ${params.slug}`);
  if (!p) notFound();
  return p;
}
