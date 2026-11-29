import { KitAntiDesvioPage, kitAntiDesvioMetadata } from '@/components/site/KitAntiDesvio';

export const dynamic = 'force-static';
export const metadata = kitAntiDesvioMetadata('en');

export default function Page() {
  return <KitAntiDesvioPage lang="en" />;
}
