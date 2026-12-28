import { ListaBlog, metadatosLista } from '@/components/site/ListaBlog';

export const dynamic = 'force-static';

export const metadata = metadatosLista(1);

export default function BlogPage() {
  return <ListaBlog pagina={1} />;
}
