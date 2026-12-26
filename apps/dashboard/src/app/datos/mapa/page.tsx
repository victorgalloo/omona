import { PaisPagina, metadataPais } from '@/components/site/MapaPaginas';

export const dynamic = 'force-static';
export const metadata = metadataPais();

export default function Page() {
  return <PaisPagina />;
}
