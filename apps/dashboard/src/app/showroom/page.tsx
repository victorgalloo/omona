import { ShowroomPage, showroomMetadata } from '@/components/site/Showroom';

export const dynamic = 'force-static';
export const metadata = showroomMetadata('es');

export default function Page() {
  return <ShowroomPage lang="es" />;
}
