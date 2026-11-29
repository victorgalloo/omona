import { KitVisibilidadPage, kitVisibilidadMetadata } from '@/components/site/KitVisibilidad';

export const dynamic = 'force-static';
export const metadata = kitVisibilidadMetadata('en');

export default function Page() {
  return <KitVisibilidadPage lang="en" />;
}
