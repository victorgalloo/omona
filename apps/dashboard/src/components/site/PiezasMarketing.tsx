import type { ReactNode } from 'react';
import { T, type Lang } from '@/components/site/planMarketingTextos';
import { fechaCorta, type Pieza, type Plan } from '@/lib/planMarketing';

/**
 * p-023 · piezas del Agente de marketing y contenido, iguales en la herramienta (GeneradorPlanMarketing, cliente) y en
 * la muestra (PlanMarketing, servidor). Sin estado: los botones (descargar, copiar) los pone quien la usa en `acciones`.
 * La imagen es un SVG 1080×1080 dibujado aquí con la base negra: texto estrella y el titular entre dos filetes;
 * titular de la pieza, nombre del negocio y ciudad. Sin fotos ni logos ajenos.
 */

const NEGRO = '#000000';
const ESTRELLA = '#f0f0fa';
/** En la página, la letra del sitio; en el archivo descargado, que ya no la trae, Arial. */
const FUENTE = { fontFamily: 'var(--font-sistema, Arial, sans-serif)' };
const preCls = 'whitespace-pre-wrap font-sans [overflow-wrap:anywhere] text-base leading-[1.5] text-obsidian';

/** Parte el texto en renglones de hasta `max` letras (una palabra larga va sola). */
function renglones(texto: string, max: number): string[] {
  const out: string[] = [];
  let linea = '';
  for (const p of texto.split(/\s+/).filter(Boolean)) {
    if (!linea) linea = p;
    else if (`${linea} ${p}`.length <= max) linea = `${linea} ${p}`;
    else {
      out.push(linea);
      linea = p;
    }
  }
  if (linea) out.push(linea);
  return out;
}

export function ImagenPieza({
  titular,
  negocio,
  ciudad,
  id,
  className = '',
}: {
  titular: string;
  negocio: string;
  ciudad: string | null;
  id?: string;
  className?: string;
}) {
  let tam = 84;
  let ls = renglones(titular, 16);
  if (ls.length > 4) {
    tam = 64;
    ls = renglones(titular, 22);
  }
  ls = ls.slice(0, 6);
  const alto = tam * 1.18;
  const banda = ls.length * alto + 120;
  const y0 = 540 - banda / 2;
  return (
    <svg
      id={id}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1080 1080"
      width="1080"
      height="1080"
      role="img"
      aria-label={`${titular} · ${negocio}${ciudad ? ` · ${ciudad}` : ''}`}
      className={`h-auto w-full max-w-full border border-hair ${className}`}
    >
      <rect width="1080" height="1080" fill={NEGRO} />
      <text x="90" y="150" fill={ESTRELLA} style={FUENTE} fontSize="40" fontWeight="700">
        {negocio.slice(0, 40)}
      </text>
      <path d={`M90 ${y0}h900M90 ${y0 + banda}h900`} stroke={ESTRELLA} strokeWidth="3" />
      {ls.map((l, i) => (
        <text key={i} x="90" y={y0 + 60 + alto * (i + 0.82)} fill={ESTRELLA} style={FUENTE} fontSize={tam} fontWeight="700">
          {l}
        </text>
      ))}
      <text x="90" y="930" fill={ESTRELLA} style={FUENTE} fontSize="44" fontWeight="700">
        {negocio.slice(0, 40)}
      </text>
      {ciudad && (
        <text x="90" y="990" fill={ESTRELLA} style={FUENTE} fontSize="36">
          {ciudad.slice(0, 48)}
        </text>
      )}
    </svg>
  );
}

function Sello({ pieza, lang }: { pieza: Pieza; lang: Lang }) {
  const g = T[lang].gen;
  return (
    <>
      <p className="mono-label text-graphite" data-sello="">
        ✓ {pieza.sello}
      </p>
      <p className="text-base leading-[1.5] text-charcoal" data-salio="">
        <span className="font-semibold text-obsidian">{g.salio}:</span> {pieza.salioDe.join(' · ')}
      </p>
    </>
  );
}

/** Una pieza: publicación (con su imagen), correo (con asunto) o idea de nota. */
export function TarjetaPieza({
  pieza,
  negocio,
  ciudad,
  lang,
  imagenId,
  acciones,
}: {
  pieza: Pieza;
  negocio: string;
  ciudad: string | null;
  lang: Lang;
  imagenId?: string;
  acciones?: ReactNode;
}) {
  const g = T[lang].gen;
  return (
    <article className="grid gap-3 border-y border-hair bg-white px-4 py-5 sm:px-5" data-pieza={pieza.tipo}>
      {pieza.tipo === 'publicacion' && (
        <>
          <p className="mono-label text-graphite">
            {g.pubH}
            {pieza.red ? ` · ${pieza.red}` : ''}
          </p>
          <div className="max-w-[420px]">
            <ImagenPieza titular={pieza.titular || ''} negocio={negocio} ciudad={ciudad} id={imagenId} />
          </div>
          <pre className={preCls}>{pieza.texto}</pre>
        </>
      )}
      {pieza.tipo === 'correo' && (
        <>
          <p className="mono-label text-graphite">{g.correoH}</p>
          <p className="text-base leading-[1.5] text-obsidian">
            <span className="font-semibold">{g.asunto}:</span> {pieza.asunto}
          </p>
          <pre className={preCls}>{pieza.texto}</pre>
        </>
      )}
      {pieza.tipo === 'nota' && (
        <>
          <p className="mono-label text-graphite">{g.notaH}</p>
          <p className="text-sub font-semibold text-obsidian">{pieza.titular}</p>
          <pre className={preCls}>{pieza.texto}</pre>
        </>
      )}
      <Sello pieza={pieza} lang={lang} />
      {acciones && <div className="flex flex-wrap items-center gap-3">{acciones}</div>}
    </article>
  );
}

/** El plan de 4 semanas: por semana, día · red · qué publicar; y las fechas que venden. */
export function PlanSemanas({ plan, lang }: { plan: Plan; lang: Lang }) {
  const g = T[lang].gen;
  return (
    <div className="grid gap-6" data-plan="" data-giro={plan.giro}>
      {plan.semanas.map((s) => (
        <section key={s.lunes} className="grid gap-2" data-semana={s.lunes}>
          <h4 className="text-base font-semibold text-obsidian">{g.semanaDe(fechaCorta(s.lunes, lang))}</h4>
          {s.publicaciones.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] border-y border-hair text-left text-base">
                <thead>
                  <tr className="mono-label text-graphite">
                    <th className="py-2 pr-4 font-normal">{g.cols.dia}</th>
                    <th className="py-2 pr-4 font-normal">{g.cols.red}</th>
                    <th className="py-2 font-normal">{g.cols.que}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {s.publicaciones.map((p, i) => (
                    <tr key={`${p.fecha}-${i}`} className="align-top">
                      <td className="py-2 pr-4 text-obsidian">
                        {p.dia} {fechaCorta(p.fecha, lang)}
                      </td>
                      <td className="py-2 pr-4 text-charcoal">{p.red}</td>
                      <td className="py-2 text-obsidian">{p.tema}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.extra && <p className="text-base leading-[1.5] text-charcoal">{g.extra[s.extra]}</p>}
        </section>
      ))}
      <section className="grid gap-2">
        <h4 className="text-base font-semibold text-obsidian">{g.fechasH}</h4>
        {plan.fechas.length ? (
          <ul className="divide-y divide-hair border-y border-hair">
            {plan.fechas.map((f, i) => (
              <li key={`${f.id}-${i}`} className="py-2.5 text-base leading-[1.5]" data-fecha={f.id}>
                <span className="font-semibold text-obsidian">
                  {f.nombre} · {f.cuando}
                </span>
                <span className="text-charcoal">
                  {' '}
                  — {f.idea}
                  {f.avisar && f.avisar < f.fecha! ? ` (${g.avisar(fechaCorta(f.avisar, lang))})` : ''}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-base text-charcoal">{g.sinFechas}</p>
        )}
      </section>
    </div>
  );
}
