import { KitWhatsAppPage, kitWhatsAppMetadata } from '@/components/site/KitWhatsApp';

export const dynamic = 'force-static';
export const metadata = kitWhatsAppMetadata('en');

export default function Page() {
  return <KitWhatsAppPage lang="en" />;
}
