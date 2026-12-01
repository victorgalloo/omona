import { RecordatorioCitaPage, recordatorioCitaMetadata } from '@/components/site/RecordatorioCita';

export const dynamic = 'force-static';
export const metadata = recordatorioCitaMetadata('en');

export default function Page() {
  return <RecordatorioCitaPage lang="en" />;
}
