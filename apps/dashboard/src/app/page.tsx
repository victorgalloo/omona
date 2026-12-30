import type { Metadata } from 'next';
import { ComoTrabajan, LoDemas, PlanesPortada, Wrap } from '@/components/site/Home';
import { Menu } from '@/components/site/Menu';
import { Paginas } from '@/components/site/Paginas';
import { Pasos } from '@/components/site/Pasos';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, PERSON } from '@/lib/entidad';
import { PORTADA_DESC as DESC, PORTADA_TITLE as TITLE, OPERAMOS, PASOS } from '@/lib/portada';
import { agendaPentest, PENTEST } from '@/lib/pentest';
import { MUDADAS } from '@/lib/secciones';
import { Cierre, Destacadas, EntradaNoche, Servicios } from '@/components/site/escala/Secciones';
import { Empezamos, Firmar } from '@/components/site/Guia';
import { Alcance, Normas, Reporte } from '@/components/site/Pentest';
import { RedViva } from '@/components/site/RedViva';
import { Ritmo, type Paso, type Tema } from '@/components/site/Ritmo';
import { Foto } from '@/components/site/TresGenios';
import s from '@/components/site/Portada.module.css';
import e from '@/components/site/escala/Escala.module.css';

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

/**
 * Las secciones que vivían aquí y ahora tienen su página: `/#ventas` y las demás llegan de ligas viejas. Va en la página y no en un
 * componente para que corra antes de pintar. Sin JavaScript, el ancla cae en su liga del directorio (`id` en `lib/secciones.ts`).
 */
const LLEVA = `(function(m){function ir(){var d=location.pathname==='/'&&m[location.hash.slice(1)];if(d){d=d.split('#');location.replace(d[0]+location.search+(d[1]?'#'+d[1]:''))}}ir();addEventListener('hashchange',ir)})(${JSON.stringify(MUDADAS)})`;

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

/**
 * El ritmo de la portada: la entrada de noche, el ejemplo de la plataforma junto a la pregunta de las normas, lo que explica el pentest, y
 * luego lo demás que hace Omona. Negro solo donde la hoja del reporte se luce. Mover una sección o cambiarle el fondo es un renglón.
 */
const RITMO: Paso[] = [
  ['blanco', Normas],
  ['blanco', Firmar],
  ['blanco', Alcance],
  ['negro', Reporte],
  ['blanco', Empezamos],
  ['blanco', Destacadas],
  ['blanco', Servicios],
  ['blanco', Cierre],
  ['blanco', Ligas],
];

export default function LandingPage() {
  return (
    <div className={s.portada}>
      <script dangerouslySetInnerHTML={{ __html: LLEVA }} />
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [{ ...ORG, description: DESC }, PERSON] }} />
      <Menu tema="negro" />
      <main id="heroe">
        <EntradaNoche>
          <p className={e.abre}>{PENTEST.pregunta}</p>
          <h1><span>{PENTEST.titular[0]}</span> <span>{PENTEST.titular[1]}</span></h1>
          <p>{PENTEST.explica}</p>
          <a className={`btn-fill ${e.boton}`} href={agendaPentest('entrada')}>{PENTEST.boton}</a>
          <p className={e.llamada}>{PENTEST.llamada}</p>
        </EntradaNoche>
        <Ritmo pasos={RITMO} tras="negro" />
      </main>
    </div>
  );
}
