import { EnVivoPagina, metadataVivo } from '@/components/site/envivo/EnVivoPagina';

export const dynamic = 'force-static';
export const metadata = metadataVivo('sombra');

export default function Page() {
  return <EnVivoPagina modo="sombra" />;
}
