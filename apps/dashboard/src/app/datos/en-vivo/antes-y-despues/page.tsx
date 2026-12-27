import { EnVivoPagina, metadataVivo } from '@/components/site/envivo/EnVivoPagina';

export const dynamic = 'force-static';
export const metadata = metadataVivo('antes');

export default function Page() {
  return <EnVivoPagina modo="antes" />;
}
