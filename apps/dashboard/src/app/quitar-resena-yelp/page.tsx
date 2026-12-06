import { ResenaYelpPage, resenaYelpMetadata } from '@/components/site/ResenaYelp';

export const dynamic = 'force-static';
export const metadata = resenaYelpMetadata('es');

export default function Page() {
  return <ResenaYelpPage lang="es" />;
}
