import { BookkeepingPage, bookkeepingMetadata } from '@/components/site/Bookkeeping';

export const dynamic = 'force-static';
export const metadata = bookkeepingMetadata('es');

export default function Page() {
  return <BookkeepingPage lang="es" />;
}
