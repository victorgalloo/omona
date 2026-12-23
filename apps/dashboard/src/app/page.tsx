import type { Metadata } from 'next';
import { Logo } from '@/components/shared/Logo';
import { Operamos } from '@/components/site/Home';
import { Pasos } from '@/components/site/Pasos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, PERSON } from '@/lib/entidad';
import { PORTADA_DESC as DESC, PORTADA_TITLE as TITLE, TITULAR_EQUIPO, PRODUCTO } from '@/lib/portada';
import { GenioDatos, GenioMarketing, GenioVentas } from '@/components/site/TresGenios';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  openGraph: {
    title: TITLE,
    description: DESC,
    locale: 'es_US',
    alternateLocale: ['en_US', 'es_MX'],
    type: 'website',
    url: BASE,
    siteName: 'Omona',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
  alternates: {
    canonical: BASE,
    languages: {
      'es-US': BASE,
      'es-MX': BASE,
      'x-default': BASE,
    },
  },
};

export default function LandingPage() {
  return (
    <div className="bg-white text-black [--section-gap:72px]">
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [{ ...ORG, description: DESC }, PERSON] }} />
      <header className="mx-auto flex max-w-[1300px] items-center justify-between px-5 py-4 md:px-12">
        <a href="/" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-electrico"><Logo />omona</a>
        <nav className="flex gap-4 font-medium"><a href="/datos">Datos MX</a><a href="/blog">Blog</a></nav>
      </header>
      <main id="heroe">
        <div className="mx-auto max-w-[1300px] px-5 pb-8 pt-4 md:px-12 md:pt-10">
          <h1 className="max-w-[24ch] text-balance text-[clamp(2.1rem,5.4vw,5rem)] font-extrabold !leading-[1.01] !tracking-[-0.055em]">{TITULAR_EQUIPO}</h1>
          <h2 className="mb-6 mt-4 text-[clamp(1.45rem,3vw,2.6rem)] font-bold leading-tight tracking-tight text-electrico md:mb-10">{PRODUCTO}</h2>
          <nav aria-label="Equipo" className="grid gap-2 border-t border-black pt-4 font-semibold lg:grid-cols-3">
            <a href="#ventas" className="hover:underline">Victor — Ventas ↓</a>
            <a href="#datos" className="hover:underline">Pepe — Infraestructura de datos ↓</a>
            <a href="#marketing" className="hover:underline">Astra NexGen — Marketing ↓</a>
          </nav>
        </div>
        <GenioVentas />
        <GenioDatos />
        <GenioMarketing />
        <section className="bg-black text-white">
          <div className="mx-auto max-w-[950px] px-5 py-8 text-center text-lg">
            <p><strong>¿Necesitas más manos?</strong> Tenemos aliados: setters, closers, ingenieros de datos, diseñadores gráficos, fotógrafos y videógrafos.</p>
            <p className="mt-4">Altos estándares de calidad. Y tokens para rato gracias a AWS for Startups y NVIDIA Inception. 🚀🔥</p>
          </div>
        </section>
        <nav aria-label="Recursos" className="flex flex-wrap justify-center gap-x-6 gap-y-3 px-5 py-6">
          <a href="/datos" id="empresas">Directorio de empresas</a><a href="/datos#mapa-mx" id="mapa-mx">Mapa de México</a>
          <a href="/seguridad">Seguridad</a><a href="/comercial-ia">Agentes</a><a href="/privacidad">Privacidad</a>
        </nav>
        <details className="border-t border-black">
          <summary className="cursor-pointer py-4 text-center font-semibold">Herramientas y planes</summary>
          <Pasos verificador="verificador" />
          <Operamos />
        </details>
      </main>
    </div>
  );
}