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
        <section id="ventas" className="bg-[#efeaff] text-[#240951]">
          <div className="mx-auto grid max-w-[1300px] items-center gap-6 px-5 py-10 md:px-12 lg:grid-cols-2 lg:py-16">
            <div>
              <p className="font-bold">Victor Jiménez Gallo · Ventas</p>
              <h3 className="my-4 text-[clamp(2rem,4.4vw,4rem)] font-extrabold uppercase !leading-none tracking-tighter">¿Qué frena<br />la venta?</h3>
              <p className="max-w-[40ch] text-lg">Arma tu proceso de ventas y automatiza el seguimiento a cada prospecto.</p>
            </div>
            <figure className="rounded-3xl bg-white p-5 sm:p-8">
              <figcaption className="flex items-center gap-4 font-bold text-[#5921b3]">Llamada de ejemplo
                <span aria-hidden="true" className="flex h-10 flex-1 items-center gap-1">
                  {[8,14,26,12,6,18,30,38,20,10,6,16,22,10,16,28,12,6,10,18,8].map((height,i) => (
                    <span key={i} style={{height}} className="max-w-2 flex-1 rounded-full bg-[#8453ee]" />
                  ))}
                </span>
              </figcaption>
              <p className="my-3 text-lg"><b>Cliente:</b> Me interesa, pero <mark className="bg-[#ffdda7] text-inherit">lo aprueba Finanzas.</mark></p>
              <p className="text-lg"><b>Victor:</b> ¿Revisamos la propuesta con ellos el martes?</p>
              <p className="mt-3 text-lg"><b>Cliente:</b> Sí, mándame la invitación.</p>
              <p className="mt-5 border-t border-[#d3c1ff] pt-4"><b>Siguiente paso:</b> Victor invita a Finanzas.</p>
            </figure>
          </div>
        </section>
        <section id="datos" className="bg-[#101312] text-white">
          <div className="mx-auto max-w-[1300px] px-5 py-10 md:px-12 lg:py-16">
            <p className="font-medium text-[#72ecb5]">Juan José «Pepe» Cardona · Infraestructura de datos</p>
            <h3 className="my-4 text-[clamp(2rem,4vw,3.6rem)] font-medium !leading-[1.06] tracking-tighter">De fuentes dispersas<br /><span className="text-[#58e3a4]">a una ficha por cliente.</span></h3>
            <p className="text-lg">Conecta tus fuentes de datos para que tu equipo las consulte en un solo lugar.</p>
            <ol aria-label="Ejemplo de integración" className="mt-7 grid items-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
              <li className="rounded-lg border border-[#52615a] bg-[#191e1b] p-4"><span className="block font-mono text-[#72ecb5]">Fuentes</span>Formularios + pagos</li>
              <li aria-hidden="true" className="justify-self-center px-4 text-2xl text-[#72ecb5]"><span className="block rotate-90 sm:rotate-0">→</span></li>
              <li className="rounded-lg border border-[#58e3a4] bg-[#143125] p-4"><span className="block font-mono text-[#72ecb5]">Base de datos</span>Clientes por correo</li>
              <li aria-hidden="true" className="justify-self-center px-4 text-2xl text-[#72ecb5]"><span className="block rotate-90 sm:rotate-0">→</span></li>
              <li className="rounded-lg border border-[#52615a] bg-[#191e1b] p-4"><span className="block font-mono text-[#72ecb5]">Tu producto</span>Ficha con historial de pagos</li>
            </ol>
          </div>
        </section>
        <section id="marketing" className="px-5 py-10 text-center text-[#131628] lg:py-16">
          <p className="font-bold">Iván Juárez · <a className="underline underline-offset-4" href="https://www.astranexgen.com/">Astra NexGen</a> · Marketing</p>
          <h3 className="mx-auto my-4 text-[clamp(1.95rem,5vw,4.6rem)] font-black uppercase !leading-none tracking-tighter">¿Muchos clics<br /><span className="text-[#6500dc]">y pocas citas?</span></h3>
          <p className="text-lg">Diseña la identidad de tu marca y crea campañas digitales.</p>
          <p className="mx-auto mt-5 max-w-[44ch] text-xl font-bold">Trae tu anuncio. Te mostramos qué cambiaríamos en la oferta para que te pidan una demo.</p>
          <a className="mt-6 inline-flex min-h-14 items-center justify-center rounded-md bg-[#6500dc] px-5 font-bold text-white hover:underline" href={agenda('equipo')}>Hablemos de tu startup</a>
        </section>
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