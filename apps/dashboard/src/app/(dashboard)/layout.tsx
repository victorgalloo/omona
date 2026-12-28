import type { Metadata } from 'next';
import { Privado, viewportNegro } from '@/lib/privado';
import { DashboardLayoutClient } from '@/components/shared/DashboardLayoutClient';

export const viewport = viewportNegro;

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <Privado><DashboardLayoutClient>{children}</DashboardLayoutClient></Privado>;
}
