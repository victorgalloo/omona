import { T, type Lang } from '@/components/site/agenteAnunciosTextos';
import { sello, type Anuncio, type Borrador } from '@/lib/agenteAnuncios';
import { dinero } from '@/lib/informeAnuncios';

/**
 * p-022 · el borrador de cambios de «Agente de anuncios». Lo pintan IGUAL la herramienta (PreparadorAnuncios, en el
 * navegador) y la muestra de la página (servidor, muestra.informe.borrador). Sin hooks: sirve en los dos lados.
 * Cada cambio lleva el sello «Listo para tu visto bueno»: aquí no se aplica nada.
 */

const preCls = 'whitespace-pre-wrap [overflow-wrap:anywhere] border-y border-hair py-3 font-mono text-base leading-[1.5] text-obsidian';

function Bloque({ rotulo, lineas, idioma }: { rotulo: string; lineas: string[]; idioma: Lang }) {
  return (
    <div className="min-w-0">
      <p className="mono-label text-graphite">{rotulo}</p>
      <ul lang={idioma} className="mt-1.5 grid gap-1">
        {lineas.map((x) => (
          <li key={x} className="text-base leading-[1.5] text-obsidian">
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnuncioNuevo({ anuncio, lang }: { anuncio: { es: Anuncio; en: Anuncio }; lang: Lang }) {
  const b = T[lang].borrador;
  return (
    <div className="mt-3 grid gap-4 sm:grid-cols-2">
      <Bloque rotulo={b.titulosEs} lineas={anuncio.es.titulos} idioma="es" />
      <Bloque rotulo={b.titulosEn} lineas={anuncio.en.titulos} idioma="en" />
      <Bloque rotulo={b.descripcionesEs} lineas={anuncio.es.descripciones} idioma="es" />
      <Bloque rotulo={b.descripcionesEn} lineas={anuncio.en.descripciones} idioma="en" />
    </div>
  );
}

export function BorradorAnuncios({ borrador, lang }: { borrador: Borrador; lang: Lang }) {
  const marca = sello(lang);
  return (
    <ol className="divide-y divide-hair border-y border-hair" data-borrador="" data-cambios={borrador.cambios.length}>
      {borrador.cambios.map((c) => (
        <li key={c.orden} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5" data-tipo={c.tipo}>
          <span className="mono-label tabular-nums text-graphite">{String(c.orden).padStart(2, '0')}</span>
          <div className="min-w-0">
            <p className="text-base leading-[1.5] text-obsidian">{c[lang]}</p>
            {c.monto !== null && <p className="mt-1 text-base font-semibold tabular-nums text-obsidian">{dinero(c.monto, c.moneda)}</p>}
            {c.tipo === 'negativas' && c.lista && (
              <pre className={`${preCls} mt-3`}>{[...c.lista.es, ...c.lista.en].join('\n')}</pre>
            )}
            {c.tipo === 'anuncio' && c.anuncio && <AnuncioNuevo anuncio={c.anuncio} lang={lang} />}
            <p className="mono-label mt-2 text-graphite">✓ {marca}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
