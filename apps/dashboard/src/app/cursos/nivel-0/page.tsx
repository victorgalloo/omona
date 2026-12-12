import { Nivel0Page, nivel0Metadata } from '@/components/site/CursoNivel0';

export const dynamic = 'force-static';
export const metadata = nivel0Metadata();

export default function Page() {
  return <Nivel0Page />;
}
