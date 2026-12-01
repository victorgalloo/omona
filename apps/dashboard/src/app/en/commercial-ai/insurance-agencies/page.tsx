import { GiroComercial, metadataGiro } from '@/components/site/GiroComercial';
import { SEGUROS } from '@/lib/giros';

export const metadata = metadataGiro(SEGUROS, 'en');

export default function InsuranceAgenciesPage() {
  return <GiroComercial par={SEGUROS} lang="en" />;
}
