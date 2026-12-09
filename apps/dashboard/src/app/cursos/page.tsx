import { CursosPage, cursosMetadata } from '@/components/site/Cursos';

export const dynamic = 'force-static';
export const metadata = cursosMetadata();

export default function Page() {
  return <CursosPage />;
}
