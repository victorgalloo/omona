import { KitWhatsAppPage, kitWhatsAppMetadata } from '@/components/site/KitWhatsApp';

export const dynamic = 'force-static';
export const metadata = kitWhatsAppMetadata('es');

export default function Page() {
  return <KitWhatsAppPage lang="es" />;
}
