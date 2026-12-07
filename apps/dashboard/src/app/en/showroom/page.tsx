import { ShowroomPage, showroomMetadata } from '@/components/site/Showroom';

export const dynamic = 'force-static';
export const metadata = showroomMetadata('en');

export default function Page() {
  return <ShowroomPage lang="en" />;
}
