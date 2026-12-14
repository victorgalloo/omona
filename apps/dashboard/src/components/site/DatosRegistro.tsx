'use client';

import { useEffect, useRef, useState } from 'react';
import { consultarDetalle } from '@/lib/datosMxDetalle';
import { DatosHistoria } from './DatosHistoria';

// Sin navegación: no llega una nueva URL ni un título con RFC a la medición de páginas.
export function DatosRegistro({ rfc, en, cerrar }: { rfc: string; en: boolean; cerrar: () => void }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [datos, recibir] = useState<Awaited<ReturnType<typeof consultarDetalle>> | 'error'>();
  useEffect(() => {
    const nodo = dialogo.current;
    nodo?.showModal();
    let activo = true;
    consultarDetalle(rfc).then((r) => { if (activo) recibir(r); }, () => { if (activo) recibir('error'); });
    return () => { activo = false; nodo?.close(); };
  }, [rfc]);
  return (
    <dialog ref={dialogo} onCancel={cerrar} aria-labelledby="titulo-registro" data-private="" data-ficha-mx
      className="m-auto max-h-[94dvh] w-full max-w-[960px] overflow-y-auto overscroll-contain border-2 border-electrico bg-paper p-0 text-obsidian [overflow-wrap:anywhere] backdrop:bg-black/60">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-electrico bg-paper px-3 py-2 sm:px-6">
        <span id="titulo-registro" className="font-mono text-sm">RFC {rfc}</span>
        <button onClick={cerrar} type="button" className="btn-fill min-h-11 px-3">{en ? 'Close' : 'Cerrar'} ×</button>
      </div>
      <div className="px-3 py-4 sm:px-6">
        {datos === undefined ? <p role="status">{en ? 'Checking sources…' : 'Consultando fuentes…'}</p>
          : datos === 'error' ? <p role="alert">{en ? 'Source unavailable. Try again.' : 'Fuente no disponible. Vuelve a intentar.'}</p>
          : !datos ? <p role="status">{en ? 'Not enough verified data for a timeline.' : 'No hay datos suficientes para documentar una cronología.'}</p> : (
            <>
              <p className="text-lg font-semibold">{datos.nombre}</p>
              {datos.parcial && <p className="mt-2">{en ? 'Partial results. Consult the original before deciding.' : 'Resultados parciales. Revisa el original antes de decidir.'}</p>}
              <DatosHistoria ficha={datos} en={en} />
              <h2 className="text-heading">{en ? 'Evidence' : 'Evidencia'}</h2>
              <p className="my-2 text-sm">{en ? 'Original labels are in Spanish. Missing records prove nothing.' : 'Los campos conservan el idioma de la fuente. La ausencia de registros no prueba nada.'}</p>
              {datos.bloques.map((b, i) => (
                <section key={i} id={`evidencia-${i + 1}`} tabIndex={-1} data-fuente={b.fuente} data-favorable={b.favorable || undefined}
                  className="scroll-mt-20 border-t border-dotted border-electrico py-4 text-sm">
                  <h3 lang="es" className="!font-sans text-lg !font-semibold !tracking-normal">#{i + 1} · {b.titulo}</h3>
                  <p className="my-2">{b.institucion} · {en ? 'Data cut-off' : 'Corte'} {b.corte} · <a href={`/datos/fuentes/${b.fuente}`} target="_blank" rel="noopener noreferrer" className="liga">{en ? 'Dataset (ES)' : 'Ficha de la fuente'}</a>
                    {b.liga && <> · <a href={b.liga} target="_blank" className="liga" rel="nofollow noopener noreferrer">{en ? 'Official source' : 'Fuente oficial'}</a></>}
                  </p>
                  <dl lang="es" className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
                    {b.datos.map(([k, v]) => <div key={k} className="contents"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                </section>
              ))}
            </>
          )}
        <a href="/datos/avisos" rel="noopener noreferrer" target="_blank" className="liga text-sm">{en ? 'Notices and corrections (ES)' : 'Avisos y correcciones'}</a>
      </div>
    </dialog>
  );
}
