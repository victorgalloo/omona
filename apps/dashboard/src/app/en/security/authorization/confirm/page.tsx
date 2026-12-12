import { ConfirmarPage, confirmarMetadata } from '@/components/site/Autorizacion';

export const dynamic = 'force-static';
export const metadata = confirmarMetadata('en');

export default function Page() {
  return <ConfirmarPage lang="en" />;
}
