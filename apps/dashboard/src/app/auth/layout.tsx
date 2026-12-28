import type { ReactNode } from 'react';
import { Privado, viewportNegro } from '@/lib/privado';

export const viewport = viewportNegro;

export default function Layout({ children }: { children: ReactNode }) {
  return <Privado>{children}</Privado>;
}
