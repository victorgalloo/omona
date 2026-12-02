import { ImplementarIAPage, implementarMetadata } from '@/components/site/ImplementarIA';

export const dynamic = 'force-static';
export const metadata = implementarMetadata('en');

export default function Page() {
  return <ImplementarIAPage lang="en" />;
}
