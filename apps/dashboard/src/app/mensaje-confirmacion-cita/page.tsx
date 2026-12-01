import { RecordatorioCitaPage, recordatorioCitaMetadata } from '@/components/site/RecordatorioCita';

export const dynamic = 'force-static';
export const metadata = recordatorioCitaMetadata('es');

export default function Page() {
  return <RecordatorioCitaPage lang="es" />;
}
