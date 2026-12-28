import type { Metadata, Viewport } from 'next';
import { Toaster } from 'sonner';
import { PHProvider } from '@/components/providers/PostHogProvider';
import { GoogleAnalytics } from '@/components/providers/GoogleAnalytics';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { BotonWhatsApp } from '@/components/site/BotonWhatsApp';
import { dDin, signos } from '@/lib/fuentes';
import './globals.css';
// Todas las páginas los llevan: así viajan en la hoja común y no en otra que retrase el titular.
import '@/components/site/Vidrio.module.css';
import '@/components/site/Menu.module.css';
import '@/components/site/Fondo.module.css';
import '@/components/site/Flotante.module.css';
import '@/components/site/Lista.module.css';

// DESIGN_SYSTEM.md: una sola letra, D-DIN en 400 y 700 (`lib/fuentes.ts`).

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://omona.tech';

// Blanco en todo lo público; el panel privado declara el suyo (`lib/privado.tsx`).
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // 22-nov-2026: omona.tech es el laboratorio open source de Victor Gallo, sin producto.
  title: {
    default: 'Omona · IA Bilingüe y Ciberseguridad en EE. UU.',
    template: '%s | Omona',
  },
  description:
    'Agentes comerciales de IA bilingües y ciberseguridad para negocios latinos en EE. UU., sobre AWS Bedrock y código abierto.',
  keywords: [
    'negocios latinos en Estados Unidos',
    'ciberseguridad para pequeñas empresas',
    'bilingual AI agents',
    'hispanic small business cybersecurity',
    'FTC Safeguards Rule',
    'Amazon Bedrock',
    'Hermes Agent',
    'Strands Agents',
    'Victor Gallo',
  ],
  authors: [{ name: 'Victor Gallo', url: 'https://victorgallo.com' }],
  creator: 'Victor Gallo',
  openGraph: {
    title: 'Omona · IA Bilingüe y Ciberseguridad en EE. UU.',
    description:
      'Agentes de IA bilingües (español e inglés) y ciberseguridad defensiva para dueños de negocios hispanos en Estados Unidos.',
    siteName: 'Omona',
    locale: 'es_US',
    alternateLocale: ['en_US', 'es_MX'],
    type: 'website',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Omona · IA Bilingüe y Ciberseguridad en EE. UU.',
    description:
      'Agentes de IA bilingües (español e inglés) y ciberseguridad defensiva para dueños de negocios hispanos en Estados Unidos.',
  },
  // Sin canonical ni hreflang aquí: cada página pública declara los suyos. Si la
  // raíz los define, las páginas noindex (privacidad, términos, login, 404)
  // heredan «canonical = portada» y Google mezcla su noindex con la portada.
  alternates: {
    types: {
      'application/rss+xml': [
        { url: '/blog/rss.xml', title: 'Omona · Notas de ingeniería' },
        { url: '/now/rss.xml', title: 'Victor Gallo · Ahora' },
      ],
      'text/plain': [{ url: '/llms.txt', title: 'llms.txt' }],
    },
  },
  // verification: { google: 'PEGAR_TOKEN_AQUI' },
  icons: {
    icon: '/icon.svg',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" data-theme="dark" suppressHydrationWarning className={`${dDin.variable} ${signos.variable}`}>
      <body className="font-sans antialiased">
        <ThemeScript />
        <GoogleAnalytics />
        <LanguageProvider>
          <PHProvider />
          {children}
          <BotonWhatsApp />
          <Toaster
            theme="dark"
            position="top-right"
            toastOptions={{
              style: {
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--foreground)',
              },
            }}
          />
        </LanguageProvider>
      </body>
    </html>
  );
}

function ThemeScript() {
  // `data-theme` es del panel privado y siempre vale «dark»: si algún navegador trae otro guardado de antes, se ignora. Lo público va
  // en blanco por `:root` y `data-tema` (globals.css), sin script: no hay destello.
  const script = `
    (function() {
      var root = document.documentElement;
      root.setAttribute('data-theme', 'dark');
      // Marca que hay JavaScript, y por tanto que el IntersectionObserver de
      // components/home/Reveal.tsx va a poder revelar el contenido. Sólo con
      // esta clase presente esconde CSS los bloques [data-reveal]: el fallo
      // tiene que ser hacia visible.
      try {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          root.classList.add('js-reveal');
        }
      } catch(e) {}
    })();
  `;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
