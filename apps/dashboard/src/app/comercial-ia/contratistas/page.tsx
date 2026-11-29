import { GiroComercial, metadataGiro } from '@/components/site/GiroComercial';
import { CONTRATISTAS } from '@/lib/giros';

export const metadata = metadataGiro(CONTRATISTAS, 'es');

export default function ContratistasPage() {
  return <GiroComercial par={CONTRATISTAS} lang="es" />;
}
