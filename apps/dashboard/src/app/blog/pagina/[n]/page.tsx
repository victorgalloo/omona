import { BLANCO, ListaBlog, metadatosLista } from '@/components/site/ListaBlog';
import { totalPaginas } from '@/lib/paginas';

export const dynamic = 'force-static';
export const dynamicParams = false;
export const viewport = BLANCO;

/** De la 2 en adelante: la 1 es `/blog` y `/blog/pagina/1` manda para allá (next.config.js). */
export function generateStaticParams() {
  return Array.from({ length: totalPaginas() - 1 }, (_, i) => ({ n: String(i + 2) }));
}

export const generateMetadata = ({ params }: { params: { n: string } }) => metadatosLista(Number(params.n));

export default function Page({ params }: { params: { n: string } }) {
  return <ListaBlog pagina={Number(params.n)} />;
}
