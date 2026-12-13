import { DatosPage, datosMetadata } from '@/components/site/DatosMx';

// HTML completo desde el servidor; se regenera a la semana (los cortes son mensuales). ?q= va a /datos/buscar/[q].
export const revalidate = 604800;
export const metadata = datosMetadata('es');

export default function Page() {
  return <DatosPage lang="es" />;
}
