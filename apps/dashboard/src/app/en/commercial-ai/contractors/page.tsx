import { GiroComercial, metadataGiro } from '@/components/site/GiroComercial';
import { CONTRATISTAS } from '@/lib/giros';

export const metadata = metadataGiro(CONTRATISTAS, 'en');

export default function ContractorsPage() {
  return <GiroComercial par={CONTRATISTAS} lang="en" />;
}
