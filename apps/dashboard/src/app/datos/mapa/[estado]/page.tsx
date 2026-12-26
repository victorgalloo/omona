import { notFound } from 'next/navigation';
import { EstadoPagina, metadataEstado } from '@/components/site/MapaPaginas';
import { ESTADOS } from '@/lib/mapaMunicipalDatos';

type P = { params: { estado: string } };
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(ESTADOS).map((estado) => ({ estado }));
export const generateMetadata = ({ params: p }: P) => (ESTADOS[p.estado] ? metadataEstado(ESTADOS[p.estado]) : {});

export default function Page({ params: p }: P) {
  const d = ESTADOS[p.estado];
  if (!d) notFound();
  return <EstadoPagina d={d} />;
}
