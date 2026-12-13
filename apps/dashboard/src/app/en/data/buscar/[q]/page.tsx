import { DatosPage, datosMetadata } from '@/components/site/DatosMx';

// /en/data?q=… se reescribe aquí (next.config.js): cada búsqueda queda en caché (ISR) una semana, así que
// Google o un visitante que repite la búsqueda no le cuestan una petición al Worker.
export const revalidate = 604800;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}
const leerQ = (q: string) => {
  try {
    return decodeURIComponent(q).slice(0, 120);
  } catch {
    return q.slice(0, 120);
  }
};
export function generateMetadata({ params }: { params: { q: string } }) {
  return datosMetadata('en', leerQ(params.q) || '-');
}

export default function Page({ params }: { params: { q: string } }) {
  return <DatosPage lang="en" q={leerQ(params.q)} />;
}
