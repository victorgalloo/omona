'use client';

import { useMemo, useRef, useState } from 'react';
import { PREGUNTAS, REGLAS, revision, type Lang, type Respuestas } from '@/lib/bookkeeping';

/**
 * Producto p-016 · revisión gratis «¿qué tan al día están tus libros?» (6 preguntas, 0 tokens, corre en el navegador).
 * Reglas: data/bookkeeping/reglas.json, las mismas que usa la entrega (reporte.py). El resultado sale al instante cuando
 * las 6 tienen respuesta. En el primer cambio del dueño manda un «uso» a /api/interes, una vez por carga y sin datos;
 * ?prueba=1 no lo manda. Molde: GeneradorContrato.tsx (p-011).
 */

const PRODUCTO = 'p-016';

const TXT = {
  es: { resultado: 'Tu resultado', juntarH: 'Qué juntar para empezar', faltan: (n: number) => `Te faltan ${n} de 6 preguntas.`, pedir: 'Pedir mi lugar' },
  en: { resultado: 'Your result', juntarH: 'What to gather to get started', faltan: (n: number) => `${n} of 6 questions left.`, pedir: 'Request my spot' },
};

const lblCls = 'block text-base font-semibold text-grafito';

export function RevisionBookkeeping({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const [resp, setResp] = useState<Respuestas>({});
  const usoEnviado = useRef(false);

  function usar() {
    if (usoEnviado.current || new URLSearchParams(window.location.search).has('prueba')) return;
    usoEnviado.current = true;
    fetch('/api/interes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
    }).catch(() => {});
  }

  const faltan = PREGUNTAS.filter((p) => !resp[p.id]).length;
  const res = useMemo(() => (faltan === 0 ? revision(resp) : null), [faltan, resp]);
  const nivelTxt = res ? REGLAS.niveles.textos[res.nivel][lang] : null;

  return (
    <div data-herramienta="bookkeeping">
      <form onSubmit={(e) => e.preventDefault()} noValidate className="ring-card grid gap-6 px-5 py-6 sm:grid-cols-2 sm:px-6">
        {PREGUNTAS.map((p, i) => (
          <fieldset key={p.id} className="min-w-0">
            <legend className={lblCls}>
              <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span> {p[lang]}
            </legend>
            <div className="mt-2 grid gap-2">
              {p.opciones.map((o) => (
                <label key={o.v} className="flex items-start gap-2.5 text-base leading-[1.45] text-charcoal">
                  <input
                    type="radio"
                    name={`rev_${p.id}`}
                    value={o.v}
                    checked={resp[p.id] === o.v}
                    onChange={() => {
                      setResp((r) => ({ ...r, [p.id]: o.v }));
                      usar();
                    }}
                    className="mt-0.5 h-4 w-4 accent-azul"
                  />
                  {o[lang]}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </form>

      <div aria-live="polite" className="mt-6 max-w-[72ch]">
        {res && nivelTxt ? (
          <div className="border-y border-hair py-4" data-nivel={res.nivel} data-juntar={res.juntar.join(' ')}>
            <p className="mono-label text-graphite">{t.resultado}</p>
            <h3 className="mt-1 text-sub font-semibold text-obsidian">{nivelTxt.titulo}</h3>
            <p className="mt-1.5 text-body leading-[1.5] text-charcoal">{nivelTxt.linea}</p>
            <h4 className="mt-4 text-body font-semibold text-obsidian">{t.juntarH}</h4>
            <ul className="mt-2 divide-y divide-hair border-y border-hair">
              {res.juntar.map((id) => (
                <li key={id} className="py-3 text-base leading-[1.5] text-charcoal" data-item={id}>
                  {REGLAS.juntar[id][lang]}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-base text-charcoal">{t.faltan(faltan)}</p>
        )}
        {res ? (
          <p className="mt-4">
            <a href="#pedir" className="liga text-base">
              {t.pedir} ↓
            </a>
          </p>
        ) : null}
        <p className="mt-4 text-base leading-[1.5] text-charcoal" data-aviso>
          {REGLAS.aviso[lang]}
        </p>
      </div>
    </div>
  );
}
