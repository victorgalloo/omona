import { BookkeepingPage, bookkeepingMetadata } from '@/components/site/Bookkeeping';

export const dynamic = 'force-static';
export const metadata = bookkeepingMetadata('en');

export default function Page() {
  return <BookkeepingPage lang="en" />;
}
