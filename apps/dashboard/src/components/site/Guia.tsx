import type { Metadata } from 'next';
import { Fragment, type ReactNode } from 'react';
import { HomeFooter } from '@/components/home/HomeFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE } from '@/lib/entidad';
import { BOTON, LLAMADA, PORTADA_GUIAS, RANGOS, type Bloque, type Punto, type SeccionGuia } from '@/lib/guiasPentest';
import { Entrada } from './Entrada';
import { Menu } from './Menu';
import { Ritmo, type Paso } from './Ritmo';
import base from './Portada.module.css';
import s from './Pentest.module.css';

/** Las páginas que explican el pentest: la misma entrada y las mismas secciones de la portada, con los textos de `lib/guiasPentest.ts`. */
type Guia = { ruta: string; title: string; desc: string; titular: readonly string[]; explica: string; explica2?: string };

export function guiaMetadata({ ruta, title, desc }: Guia): Metadata {
  const url = BASE + ruta;
  return {
    title: { absolute: title },
    description: desc,
    openGraph: { title, description: desc, locale: 'es_US', alternateLocale: ['es_MX'], type: 'website', url, siteName: 'Omona' },
    twitter: { card: 'summary_large_image', title, description: desc },
    alternates: { canonical: url, languages: { 'es-US': url, 'es-MX': url, 'x-default': url } },
  };
}

/** `[palabras](ruta)` → liga. */
export function Texto({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\[[^\]]+\]\([^)]+\))/g).map((t, i) => {
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(t);
        return m ? <a key={i} href={m[2]}>{m[1]}</a> : <Fragment key={i}>{t}</Fragment>;
      })}
    </>
  );
}

const sinLigas = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/** FAQPage de preguntas que están a la vista en la página. */
export const faqLd = (ruta: string, preguntas: readonly Punto[]) => ({
  '@type': 'FAQPage',
  '@id': `${BASE + ruta}#faq`,
  inLanguage: 'es-MX',
  mainEntity: preguntas.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: sinLigas(a) } })),
});

export function Puntos({ puntos, orden }: { puntos: readonly Punto[]; orden?: boolean }) {
  const Lista = orden ? 'ol' : 'ul';
  return (
    <Lista className={`${s.reglas} ${orden ? s.orden : ''}`}>
      {puntos.map(([b, t]) => <li key={b}><b>{b}</b> <Texto>{t}</Texto></li>)}
    </Lista>
  );
}

export function Preguntas({ preguntas }: { preguntas: readonly Punto[] }) {
  return (
    <div className={s.preguntas}>
      {preguntas.map(([q, a]) => <div key={q}><h3>{q}</h3><p><Texto>{a}</Texto></p></div>)}
    </div>
  );
}

function Rangos() {
  const { columnas, filas, fuentes, nota, otra, fecha } = RANGOS;
  return (
    <>
      <table className={`table-stack ${s.rangos}`}>
        <thead><tr>{columnas.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {filas.map(([que, rango, f]) => (
            <tr key={que}>
              <th scope="row">{que}</th>
              <td data-label="En pesos">{rango}</td>
              <td data-label="Fuente"><a href={fuentes[f].liga} rel="nofollow noopener">{fuentes[f].nombre}</a></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={s.nota}>{nota}</p>
      <p className={s.nota}>{otra[0]} <a href={otra[2]} rel="nofollow noopener">{otra[1]}</a> {otra[3]} {fecha}</p>
    </>
  );
}

function Pieza({ b }: { b: Bloque }) {
  if (b.tipo === 'parrafo') return <p className={s.parrafo}><Texto>{b.texto}</Texto></p>;
  if (b.tipo === 'puntos') return <Puntos puntos={b.puntos} orden={b.orden} />;
  if (b.tipo === 'preguntas') return <Preguntas preguntas={b.preguntas} />;
  return <Rangos />;
}

/** Título a la izquierda y contenido a la derecha, como en la portada. */
export function Seccion({ id, titulo, children }: { id: string; titulo: string; children: ReactNode }) {
  return (
    <section id={id} className={`${s.seccion} ${s.corta}`}>
      <div className={`${base.marco} ${s.par}`}>
        <h2>{titulo}</h2>
        <div className={s.cuerpo}>{children}</div>
      </div>
    </section>
  );
}

export function paso({ id, titulo, bloques }: SeccionGuia): Paso {
  return ['blanco', () => <Seccion id={id} titulo={titulo}>{bloques.map((b, i) => <Pieza key={i} b={b} />)}</Seccion>];
}

/** El último llamado de la página. */
export function cierre(href: string, titulo = 'Agenda tu llamada'): Paso {
  return ['blanco', () => (
    <Seccion id="agenda" titulo={titulo}>
      <p className={s.parrafo}>{LLAMADA}</p>
      <a className={`btn-fill ${s.boton}`} href={href}>{BOTON}</a>
    </Seccion>
  )];
}

export function GuiaPage({ guia, accion, pasos, ld = [] }: { guia: Guia; accion: ReactNode; pasos: Paso[]; ld?: Record<string, unknown>[] }) {
  const url = BASE + guia.ruta;
  const pagina = { '@type': 'WebPage', '@id': `${url}#pagina`, url, name: guia.title, description: guia.desc, inLanguage: 'es-MX' };
  return (
    <div className={base.portada}>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': [pagina, ...ld] }} />
      <Menu />
      <main>
        <Entrada>
          <div className={`${base.marco} ${base.titular} ${base.sola}`}>
            <h1>{guia.titular.map((t, i) => <Fragment key={t}>{i > 0 && ' '}<span>{t}</span></Fragment>)}</h1>
            <p>{guia.explica}</p>
            {guia.explica2 && <p>{guia.explica2}</p>}
            {accion}
          </div>
        </Entrada>
        <Ritmo pasos={pasos} />
      </main>
      <HomeFooter />
    </div>
  );
}

const { firmar, empezamos } = PORTADA_GUIAS;

/** Portada, después de la entrada: para quien llega porque su cliente le pidió el reporte. */
export function Firmar() {
  return (
    <Seccion id="firmar" titulo={firmar.titular}>
      <p className={s.parrafo}>{firmar.texto}</p>
      <p className={s.ligas}>{firmar.ligas.map(([t, href]) => <a key={href} href={href}>{t}</a>)}</p>
    </Seccion>
  );
}

/** Portada, después de la hoja del reporte: qué pasa a partir de la llamada. */
export function Empezamos() {
  return (
    <Seccion id="empezamos" titulo={empezamos.titular}>
      <Puntos puntos={empezamos.pasos} orden />
      <p className={s.ligas}><a href={empezamos.liga[1]}>{empezamos.liga[0]}</a></p>
    </Seccion>
  );
}
