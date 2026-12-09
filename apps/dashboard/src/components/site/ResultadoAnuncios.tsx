import { T, type Lang } from '@/components/site/informeAnunciosTextos';
import { R, dinero, nombreNivel, nombrePlataforma, textoError, type Junto, type Lectura } from '@/lib/informeAnuncios';

/**
 * p-021 · bloque de resultado de «Informe de tus anuncios». Lo pintan IGUAL la herramienta (LectorAnuncios, en el
 * navegador) y la muestra de la página (servidor, con leer()/juntar() sobre los archivos de muestra.json).
 * Sin 'use client' ni nada de servidor: sirve en los dos lados.
 */

export type LecturaArchivo = { archivo: string; lectura: Lectura };
type Ok = Extract<Lectura, { ok: true }>;

const h3Cls = 'text-sub font-semibold text-obsidian';

export function ResultadoAnuncios({ lecturas, junto, lang }: { lecturas: LecturaArchivo[]; junto: Junto; lang: Lang }) {
  const t = T[lang];
  const oks = lecturas.filter((x): x is { archivo: string; lectura: Ok } => x.lectura.ok);
  const medidas = oks.filter((x) => x.lectura.tiene_resultados);
  const sinMedir = oks.filter((x) => !x.lectura.tiene_resultados);
  // Las lecturas sin columna de resultados no entran a junto.fugas: lo que más gastó, de cada una.
  const fugasSinMedir = sinMedir
    .flatMap((x) => x.lectura.fugas.map((f) => ({ ...f, plataforma: x.lectura.plataforma, moneda: x.lectura.moneda })))
    .sort((a, b) => b.gasto - a.gasto)
    .slice(0, R.fugas_mostradas);

  return (
    <div className="grid gap-6">
      <h3 className={h3Cls}>{t.res.titulo}</h3>

      {oks.length > 0 && (
        <div className="grid gap-2 border-y border-hair py-4">
          {junto.por_moneda.map((m) => (
            <p key={m.moneda || '-'} className="text-body leading-[1.5] text-obsidian">
              <span className="font-semibold">{t.res.gastaste(dinero(m.gasto, m.moneda))}</span>
              {m.gasto_sin_resultado !== null && m.sin_resultado_de_cada_100 !== null && (
                <> {t.res.sinResultado(dinero(m.gasto_sin_resultado, m.moneda), m.sin_resultado_de_cada_100, t.res.unidad(m.moneda))}</>
              )}
            </p>
          ))}
          {junto.por_moneda.length > 1 && <p className="text-base leading-[1.5] text-charcoal">{t.res.monedas}</p>}
        </div>
      )}

      <ul className="divide-y divide-hair border-y border-hair">
        {lecturas.map(({ archivo, lectura: l }, i) => (
          <li key={`${archivo}-${i}`} className="py-3 text-base leading-[1.5]">
            <p className="mono-label text-graphite [overflow-wrap:anywhere]">{archivo}</p>
            {l.ok ? (
              <>
                <p className="mt-1 font-medium text-obsidian">{t.res.archivo(nombrePlataforma(l.plataforma, lang), nombreNivel(l.nivel, l.plataforma, lang))}</p>
                {!l.tiene_resultados && <p className="mt-1 text-charcoal">{R.textos.sin_resultados[lang]}</p>}
                {l.resultados_no_clientes && <p className="mt-1 text-charcoal">{R.textos.resultados_no_clientes[lang]}</p>}
                {l.mejor && <p className="mt-1 text-charcoal">{t.res.mejor(l.mejor.nombre, dinero(l.mejor.costo_por_resultado, l.moneda))}</p>}
              </>
            ) : (
              <p className="mt-1 text-obsidian">× {textoError(l.error, lang)}</p>
            )}
          </li>
        ))}
      </ul>

      {medidas.length > 0 && (
        <div>
          <h4 className="text-body font-semibold text-obsidian">{t.res.fugas}</h4>
          {junto.fugas.length ? (
            <Fugas lista={junto.fugas} lang={lang} />
          ) : (
            <p className="mt-2 text-base leading-[1.5] text-charcoal">{t.res.sinFugas}</p>
          )}
        </div>
      )}
      {fugasSinMedir.length > 0 && (
        <div>
          <h4 className="text-body font-semibold text-obsidian">{t.res.fugasSinMedir}</h4>
          <Fugas lista={fugasSinMedir} lang={lang} />
        </div>
      )}

      {oks.length > 0 && (
        <div className="tarjeta-negra px-5 py-5 sm:px-6">
          <p className="text-base font-semibold">{t.res.cambio}</p>
          <p className="mt-2 text-body leading-[1.5]">{junto.cambio[lang]}</p>
        </div>
      )}

      <p className="text-base leading-[1.5] text-obsidian">
        {t.res.pedir}{' '}
        <a href="#pedir" className="liga">
          {t.boton}
        </a>
      </p>
    </div>
  );
}

function Fugas({
  lista,
  lang,
}: {
  lista: { nombre: string; contexto: string; gasto: number; clics: number; plataforma: string; moneda: string | null }[];
  lang: Lang;
}) {
  const t = T[lang];
  return (
    <ol className="mt-2 divide-y divide-hair border-y border-hair">
      {lista.map((f, i) => (
        <li key={`${f.plataforma}-${f.contexto}-${f.nombre}`} className="grid grid-cols-[2rem_minmax(0,1fr)_auto] gap-x-4 py-3 text-base leading-[1.5]">
          <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
          <span className="min-w-0 [overflow-wrap:anywhere]">
            <span className="font-semibold text-obsidian">{f.nombre}</span>
            {f.contexto && <span className="text-charcoal"> {t.res.enCampana(f.contexto)}</span>}
            <span className="block text-charcoal">
              {nombrePlataforma(f.plataforma, lang)} · {t.res.clics(f.clics)}
            </span>
          </span>
          <span className="font-semibold tabular-nums text-obsidian">{dinero(f.gasto, f.moneda)}</span>
        </li>
      ))}
    </ol>
  );
}
