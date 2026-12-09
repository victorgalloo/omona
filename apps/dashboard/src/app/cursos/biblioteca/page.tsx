import { BibliotecaPage, bibliotecaMetadata } from '@/components/site/CursosPrompts';

export const dynamic = 'force-static';
export const metadata = bibliotecaMetadata();

export default function Page() {
  return <BibliotecaPage />;
}
