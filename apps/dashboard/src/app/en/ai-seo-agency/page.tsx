import { PosicionamientoPage, posicionamientoMetadata } from '@/components/site/PosicionamientoServicio';

export const dynamic = 'force-static';
export const metadata = posicionamientoMetadata('en');

export default function Page() {
  return <PosicionamientoPage lang="en" />;
}
