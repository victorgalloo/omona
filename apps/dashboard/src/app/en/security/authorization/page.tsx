import { AutorizacionPage, autorizacionMetadata } from '@/components/site/Autorizacion';

export const dynamic = 'force-static';
export const metadata = autorizacionMetadata('en');

export default function Page() {
  return <AutorizacionPage lang="en" />;
}
