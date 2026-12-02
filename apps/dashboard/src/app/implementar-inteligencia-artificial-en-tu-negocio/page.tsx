import { ImplementarIAPage, implementarMetadata } from '@/components/site/ImplementarIA';

export const dynamic = 'force-static';
export const metadata = implementarMetadata('es');

export default function Page() {
  return <ImplementarIAPage lang="es" />;
}
