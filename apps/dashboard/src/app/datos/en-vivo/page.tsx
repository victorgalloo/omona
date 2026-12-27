import { EnVivoPagina, metadataVivo } from '@/components/site/envivo/EnVivoPagina';

export const dynamic = 'force-static';
export const metadata = metadataVivo('vivo');

export default function Page() {
  return <EnVivoPagina modo="vivo" />;
}
