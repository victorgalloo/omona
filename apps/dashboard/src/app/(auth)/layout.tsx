import type { Metadata } from 'next';
import { Privado, viewportNegro } from '@/lib/privado';

export const viewport = viewportNegro;

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <Privado>{children}</Privado>;
}
