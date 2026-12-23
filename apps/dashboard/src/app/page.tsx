import type { Metadata } from 'next';
import { Logo } from '@/components/shared/Logo';
import { Operamos } from '@/components/site/Home';
import { Pasos } from '@/components/site/Pasos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, PERSON } from '@/lib/entidad';
import { agenda } from '@/lib/oferta';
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

const BOTON = 'Hablemos de tu startup';
const CLASE_BOTON = 'inline-flex min-h-[48px] shrink-0 items-center rounded-full px-6 py-3 font-semibold transition-colors';

const EMPEZAMOS = [
  { titular: 'Hablamos 30 minutos.', frase: 'Nos cuentas a dónde quieres llegar y qué quieres mover primero: ventas, datos o marketing.' },
  { titular: 'Te decimos por dónde empezar.', frase: 'Y quién de nosotros lo toma.' },
  { titular: 'Te mandamos la cotización.', frase: 'Con lo que incluye, para que decidas.' },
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
          <h2 className="mt-4 text-[clamp(1.45rem,3vw,2.6rem)] font-bold leading-tight tracking-tight text-electrico">{PRODUCTO}</h2>
          <p className="mt-4 max-w-[62ch] text-pretty text-[17px] leading-normal md:text-xl md:leading-normal">Súmale a tu startup un equipo de ventas, datos y marketing. Victor toma las ventas, Pepe los datos e Iván el marketing. Tú te dedicas a construir el producto.</p>
          <div className="mb-8 mt-6 flex flex-col items-start gap-x-6 gap-y-3 md:mb-10 md:flex-row md:items-center">
            <a href={agenda('portada-entrada')} className={`${CLASE_BOTON} bg-electrico text-white hover:bg-black`}>{BOTON}</a>
            <p className="text-pretty">Eliges día y hora. La videollamada es de 30 minutos y gratis.</p>
          </div>
          <nav aria-label="Equipo" className="grid gap-x-8 gap-y-2 border-t border-black pt-4 font-semibold max-[379px]:tracking-[-0.04em] lg:flex lg:justify-between">
            <a href="#ventas" className="hover:underline">Victor — Ventas ↓</a>
            <a href="#datos" className="hover:underline">Pepe — Arquitectura e Ingeniería de Datos ↓</a>
            <a href="#marketing" className="hover:underline">Astra NexGen — Marketing ↓</a>
          </nav>
        </div>
        <GenioVentas />
        <GenioDatos />
        <GenioMarketing />
        <section className="bg-black text-white">
          <div className="mx-auto max-w-[950px] text-pretty px-5 py-10 text-center text-lg">
            <p><strong>¿Necesitas más manos?</strong> Tenemos aliados: setters que agendan tus citas, closers que llevan la venta, ingenieros de datos, diseñadores gráficos, fotógrafos y videógrafos.</p>
            <p className="mt-4">Altos estándares de calidad: todo lo que sale a tu nombre lleva tu visto bueno. Y tokens para rato gracias a AWS for Startups y NVIDIA <span className="whitespace-nowrap">Inception. 🚀🔥</span></p>
          </div>
        </section>
        <section className="mx-auto grid max-w-[1300px] gap-x-16 gap-y-4 px-5 py-14 md:px-12 md:py-20 lg:grid-cols-[auto_1fr] lg:items-center">
          <h2 className="text-[clamp(1.8rem,4.2vw,3.5rem)] font-extrabold !leading-[1.04] !tracking-[-0.045em]">Qué ganamos nosotros</h2>
          <p className="max-w-[46ch] text-pretty text-xl leading-normal md:text-2xl md:leading-normal">Omona también es una startup. Un proyecto tuyo que sale bien nos ayuda a conseguir el siguiente.</p>
        </section>
        <section className="bg-electrico text-white">
          <div className="mx-auto max-w-[1300px] px-5 py-14 md:px-12 md:py-20">
            <h2 className="text-balance text-[clamp(2.4rem,6vw,5rem)] font-extrabold !leading-[1.02] !tracking-[-0.055em]">Así empezamos.</h2>
            <ol className="mt-8 grid gap-8 md:mt-12 md:grid-cols-3">
              {EMPEZAMOS.map(({ titular, frase }, i) => (
                <li key={titular} className="border-t border-white pt-4">
                  <span aria-hidden="true" className="text-lg font-bold">{i + 1}</span>
                  <h3 className="mt-2 text-balance text-2xl font-bold !leading-tight tracking-tight">{titular}</h3>
                  <p className="mt-2 text-pretty text-lg">{frase}</p>
                </li>
              ))}
            </ol>
            <a href={agenda('portada-cierre')} className={`${CLASE_BOTON} mt-10 bg-white text-electrico hover:bg-black hover:text-white`}>{BOTON}</a>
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