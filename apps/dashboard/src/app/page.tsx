import type { Metadata } from 'next';
import { ComoTrabajan, LoDemas, PlanesPortada, Wrap } from '@/components/site/Home';
import { MapaPortada } from '@/components/site/MapaPortada';
import { Menu } from '@/components/site/Menu';
import { Paginas } from '@/components/site/Paginas';
import { Pasos } from '@/components/site/Pasos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, PERSON } from '@/lib/entidad';
import { PORTADA_DESC as DESC, PORTADA_TITLE as TITLE, OPERAMOS, PASOS, EXPLICA_SEG, TITULAR_EQUIPO, TITULAR_SEG, PRODUCTO } from '@/lib/portada';
import { Apoyos } from '@/components/site/Apoyos';
import { Entrada } from '@/components/site/Entrada';
import { BloqueMarketing } from '@/components/site/BloqueMarketing';
import { RedViva } from '@/components/site/RedViva';
import { Ritmo, type Paso, type Tema } from '@/components/site/Ritmo';
import { Ciberseguridad } from '@/components/site/Ciberseguridad';
import { GloboPortada } from '@/components/site/GloboPortada';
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

/** Los aliados: con su propia línea arriba y sin foto. */
function Manos() {
  return (
    <section className={s.manos}>
      <div className={s.marco}>
        <div className={s.texto}>
          <p><strong className={s.grito}>¿Necesitas más manos?</strong> Tenemos aliados: setters, closers, ingenieros de datos, diseñadores gráficos, fotógrafos y videógrafos.</p>
          <p>Altos estándares de calidad. Y tokens para rato gracias a AWS for Startups y NVIDIA Inception. <span className={s.emoji}>🚀🔥</span></p>
        </div>
      </div>
    </section>
  );
}

/** Lo que se abre a un lado del directorio. Al llegar por su ancla (`/#planes`, `/#verificador`…) `Menu.tsx` lo abre. */
const PLEGADOS: [string, () => React.ReactNode][] = [
  ['Planes', () => <PlanesPortada />],
  [PASOS.es.rotulo, () => <Pasos verificador="verificador" />],
  [OPERAMOS.plegado, () => <ComoTrabajan />],
  ['Quién está detrás', () => <Wrap className="py-10"><LoDemas interno /></Wrap>],
];

/** Todas las páginas y lo plegado: el pie de la portada. */
function Ligas({ tema }: { tema: Tema }) {
  return (
    <div className={`${s.seccion} ${s.recursos}`}>
      <Foto nombre="fibra" tema={tema} />
      <RedViva />
      <Paginas />
      <div className={s.plegados}>
        {PLEGADOS.map(([titulo, ver]) => (
          <details key={titulo} className={s.plegado}>
            <summary>{titulo}</summary>
            {ver()}
          </details>
        ))}
      </div>
    </div>
  );
}

/** El ritmo de la portada después de la entrada, que es negra: blanco y negro de dos en dos. Mover una sección o cambiarle el fondo es un renglón. */
const RITMO: Paso[] = [
  ['blanco', Ciberseguridad],
  ['blanco', GenioVentas],
  ['blanco', GenioDatos],
  ['negro', BloqueMarketing],
  ['negro', MapaPortada],
  ['negro', Manos],
  ['blanco', Ligas],
];

export default function LandingPage() {
  return (
    <div className={s.portada}>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [{ ...ORG, description: DESC }, PERSON] }} />
      <Menu />
      <main id="heroe">
        <Entrada apoyos={<Apoyos />}>
          <div className={`${s.marco} ${s.doble}`}>
            <div className={s.titular}>
              <h1><span>{TITULAR_SEG[0]}</span> <span>{TITULAR_SEG[1].replace(/(SOC|ISO) /g, '$1\u00a0')}</span></h1>
              <p>{EXPLICA_SEG}</p>
              <a className={`btn-fill ${s.boton}`} href="#ciberseguridad">Ver cómo te preparamos</a>
            </div>
            <GloboPortada />
          </div>
          <div className={`${s.marco} ${s.tambien}`}>
            <h2>{TITULAR_EQUIPO}</h2>
            <p>{PRODUCTO}</p>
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
