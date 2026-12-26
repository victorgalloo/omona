import { notFound } from 'next/navigation';
import { MunicipioPagina, metadataMunicipio } from '@/components/site/MapaPaginas';
import { ESTADOS } from '@/lib/mapaMunicipalDatos';

type P = { params: { estado: string; municipio: string } };
export const dynamic = 'force-static';
export const dynamicParams = false;
export const generateStaticParams = () => Object.values(ESTADOS).flatMap((d) => d.municipios.map((m) => ({ estado: d.slug, municipio: m.s })));
const busca = ({ params: p }: P) => { const d = ESTADOS[p.estado], m = d?.municipios.find((x) => x.s === p.municipio); return d && m ? { d, m } : null; };

export function generateMetadata(p: P) {
  const x = busca(p);
  return x ? metadataMunicipio(x.d, x.m) : {};
}
export default function Page(p: P) {
  const x = busca(p);
  if (!x) notFound();
  return <MunicipioPagina d={x.d} m={x.m} />;
}
