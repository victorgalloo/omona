import { DatosPage, datosMetadata } from '@/components/site/DatosMx';

export const revalidate = 604800;
export const metadata = datosMetadata('en');

export default function Page() {
  return <DatosPage lang="en" />;
}
