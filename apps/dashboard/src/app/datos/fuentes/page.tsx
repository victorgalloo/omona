import { FuentesPage, fuentesMetadata } from '@/components/site/DatosFuentes';

export const revalidate = 604800;
export const metadata = fuentesMetadata;

export default function Page() {
  return <FuentesPage />;
}
