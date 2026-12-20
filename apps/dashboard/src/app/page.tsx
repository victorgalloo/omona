import type { Metadata } from 'next';
import { Logo } from '@/components/shared/Logo';
import { Operamos } from '@/components/site/Home';
import { Pasos } from '@/components/site/Pasos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, PERSON } from '@/lib/entidad';
import { PORTADA_DESC as DESC, PORTADA_TITLE as TITLE, TITULAR_EQUIPO, PRODUCTO } from '@/lib/portada';
import { agenda } from '@/lib/oferta';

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

const equipo = [
  { nombre: 'Victor Jiménez Gallo', area: 'Ventas', tarea: 'Arma tu proceso de ventas y automatiza el seguimiento a cada prospecto.' },
  { nombre: 'Juan José «Pepe» Cardona', area: 'Infraestructura de datos', tarea: 'Conecta tus fuentes de datos para que tu equipo las consulte en un solo lugar.' },
  { nombre: 'Iván Juárez', area: 'Marketing', tarea: 'Diseña la identidad de tu marca y crea campañas digitales.', url: 'https://www.astranexgen.com/' },
];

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
          <ol className="grid gap-x-8 md:grid-cols-3">
            {equipo.map(({ nombre, area, tarea, url }) => (
              <li key={area} className="border-t-2 border-black py-3 md:py-5">
                <h3 className="text-xl font-bold tracking-tight lg:text-2xl">
                  {url ? <a href={url} className="underline decoration-electrico underline-offset-4">{nombre}</a> : nombre}
                </h3>
                <p className="font-semibold text-electrico">{area}</p>
                <p className="mt-1 max-w-[40ch] text-base leading-snug lg:text-lg">{tarea}</p>
              </li>
            ))}
          </ol>
        </div>
        <section className="bg-black text-white">
          <div className="mx-auto grid max-w-[1300px] items-center gap-6 px-5 py-8 md:grid-cols-[1fr_auto] md:px-12">
            <div className="max-w-[65ch] text-lg leading-snug">
              <p><strong>¿Necesitas más manos?</strong> Sumamos a nuestros aliados: setters, closers, ingenieros de datos, diseñadores gráficos, fotógrafos y videógrafos.</p>
              <p className="mt-3">Antes de entregar, probamos el recorrido completo, del anuncio a la cita.</p>
              <p className="mt-4 text-base">Omona cuenta con el apoyo de AWS for Startups y de NVIDIA Inception. 🚀🔥</p>
            </div>
            <a className="inline-flex min-h-14 items-center justify-center bg-electrico px-6 font-bold text-white hover:underline focus-visible:outline-white" href={agenda('equipo')}>Agenda tu videollamada</a>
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
