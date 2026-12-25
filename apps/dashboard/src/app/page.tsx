import type { Metadata } from 'next';
import { Logo } from '@/components/shared/Logo';
import { Operamos } from '@/components/site/Home';
import { Pasos } from '@/components/site/Pasos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, PERSON } from '@/lib/entidad';
import { PORTADA_DESC as DESC, PORTADA_TITLE as TITLE, TITULAR_EQUIPO, PRODUCTO } from '@/lib/portada';
import { Apoyos } from '@/components/site/Apoyos';
import { Entrada } from '@/components/site/Entrada';
import { BloqueMarketing } from '@/components/site/BloqueMarketing';
import { Ritmo, type Paso, type Tema } from '@/components/site/Ritmo';
import { Foto, GenioDatos, GenioVentas } from '@/components/site/TresGenios';
import s from '@/components/site/Portada.module.css';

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

/** Los aliados. */
function Manos({ tema }: { tema: Tema }) {
  return (
    <section className={s.seccion}>
      <Foto nombre="cuantica" tema={tema} />
      <div className={s.marco}>
        <div className={s.texto}>
          <p><strong className={s.grito}>¿Necesitas más manos?</strong> Tenemos aliados: setters, closers, ingenieros de datos, diseñadores gráficos, fotógrafos y videógrafos.</p>
          <p>Altos estándares de calidad. Y tokens para rato gracias a AWS for Startups y NVIDIA Inception. <span className={s.emoji}>🚀🔥</span></p>
        </div>
      </div>
    </section>
  );
}

/** La lista de ligas y las herramientas plegadas: el pie de la portada. */
function Ligas({ tema }: { tema: Tema }) {
  return (
    <div className={`${s.seccion} ${s.recursos}`}>
      <Foto nombre="fibra" tema={tema} />
      <div className={s.marco}>
        <nav aria-label="Recursos">
          <a href="/datos" id="empresas">Directorio de empresas</a><a href="/datos#mapa-mx" id="mapa-mx">Mapa de México</a>
          <a href="/seguridad">Seguridad</a><a href="/comercial-ia">Agentes</a><a href="/privacidad">Privacidad</a>
        </nav>
      </div>
      <details className={s.plegado}>
        <summary>Herramientas y planes</summary>
        <Pasos verificador="verificador" />
        <Operamos />
      </details>
      {/* La licencia de `torre-dia` obliga a que este crédito se vea (`IMAGENES-CREDITOS.md`). */}
      <p className={s.credito}>Foto de la torre: <a href="https://commons.wikimedia.org/wiki/File:Moscow,_Evolution_Tower_(401).jpg">karel291</a>, <a href="https://creativecommons.org/licenses/by/3.0/deed.es">CC BY 3.0</a>, recortada y con el color ajustado.</p>
    </div>
  );
}

/** El ritmo de la portada después de la entrada, que es negra: blanco y negro de dos en dos. Mover una sección o cambiarle el fondo es un renglón. */
const RITMO: Paso[] = [
  ['blanco', GenioVentas],
  ['blanco', GenioDatos],
  ['negro', BloqueMarketing],
  ['negro', Manos],
  ['blanco', Ligas],
];

export default function LandingPage() {
  return (
    <div className={s.portada}>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [{ ...ORG, description: DESC }, PERSON] }} />
      <header data-entrada className={`${s.marco} ${s.menu}`}>
        <a href="/" className={s.marca}><Logo />omona</a>
        <nav><a href="/datos">Datos MX</a><a href="/blog">Blog</a></nav>
      </header>
      <main id="heroe">
        <Entrada apoyos={<Apoyos />} sale={RITMO[0][0]}>
          <div className={`${s.marco} ${s.titular}`}>
            <h1>{TITULAR_EQUIPO}</h1>
            <h2>{PRODUCTO}</h2>
          </div>
          <nav aria-label="Equipo" className={`${s.marco} ${s.equipo}`}>
            <a href="#ventas">Victor — Ventas ↓</a>
            <a href="#datos">Pepe — Infraestructura de datos ↓</a>
            <a href="#marketing">Astra NexGen — Marketing ↓</a>
          </nav>
        </Entrada>
        <Ritmo pasos={RITMO} />
      </main>
    </div>
  );
}
