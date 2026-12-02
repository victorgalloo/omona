import { KitFichasPage, kitFichasMetadata } from '@/components/site/KitFichas';

export const dynamic = 'force-static';
export const metadata = kitFichasMetadata('es');

export default function Page() {
  return <KitFichasPage lang="es" />;
}
