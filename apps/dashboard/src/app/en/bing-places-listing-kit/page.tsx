import { KitFichasPage, kitFichasMetadata } from '@/components/site/KitFichas';

export const dynamic = 'force-static';
export const metadata = kitFichasMetadata('en');

export default function Page() {
  return <KitFichasPage lang="en" />;
}
