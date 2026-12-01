import { GiroComercial, metadataGiro } from '@/components/site/GiroComercial';
import { SEGUROS } from '@/lib/giros';

export const metadata = metadataGiro(SEGUROS, 'es');

export default function SegurosPage() {
  return <GiroComercial par={SEGUROS} lang="es" />;
}
