import { KitSeoPage, kitSeoMetadata } from '@/components/site/KitSeo';

export const dynamic = 'force-static';
export const metadata = kitSeoMetadata('en');

export default function Page() {
  return <KitSeoPage lang="en" />;
}
