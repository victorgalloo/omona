import { KitAntiDesvioPage, kitAntiDesvioMetadata } from '@/components/site/KitAntiDesvio';

export const dynamic = 'force-static';
export const metadata = kitAntiDesvioMetadata('es');

export default function Page() {
  return <KitAntiDesvioPage lang="es" />;
}
