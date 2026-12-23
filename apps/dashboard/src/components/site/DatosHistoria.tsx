import { fechaCorte } from '@/lib/datosMx';
import type { consultarDetalle } from '@/lib/datosMxDetalle';
type FichaEmpresa = NonNullable<Awaited<ReturnType<typeof consultarDetalle>>>;

export function DatosHistoria({ ficha, en = false }: { ficha: FichaEmpresa; en?: boolean }) {
  const { bloques } = ficha;
  const evidencia = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const destino = document.getElementById(e.currentTarget.hash.slice(1));
    destino?.focus({ preventScroll: true });
    destino?.scrollIntoView({ block: 'start' });
  };
  const fechas = bloques.flatMap((b, i) => (b.eventos || []).map((ev) => ({ ...ev, i })))
    .sort((a, b) => b.fecha.localeCompare(a.fecha) || a.i - b.i);
  const fecha = (s: string) => fechaCorte(s, en ? 'en' : 'es');
  return (
    <section className="my-5 max-w-[860px] text-[15px] [overflow-wrap:anywhere]" data-cronologia aria-labelledby="historia">
      <h2 id="historia" className="text-heading">{en ? 'What the records show' : 'Qué consta en cada registro'}</h2>
      <p className="mt-2">{en ? 'Each status applies only to its own record. Check the notice and the latest publication before making a decision. These are not current alerts.' : 'Cada situación corresponde solo a su registro. Antes de decidir, coteja el oficio con la última publicación. No son alertas vigentes.'}</p>
      {ficha.molde === '69b' && <p className="mt-2">{en ? '“Presunto” is a presumption, not a final decision. “Definitivo” is a separate stage. “Desvirtuado” and “Sentencia Favorable” are favorable outcomes.' : 'Presunto no significa definitivo. Desvirtuado y sentencia favorable son resultados favorables del procedimiento indicado.'}</p>}
      <ol className="mt-4 divide-y divide-dotted divide-electrico border-y border-electrico">
        {bloques.map((b, i) => (
          <li key={i} className="py-2" data-registro={i + 1}>
            <a className="liga font-semibold" onClick={evidencia} href={`#evidencia-${i + 1}`}>#{i + 1} · <span lang="es">{b.titulo}</span></a>
            {b.comparado && <span className="block text-sm">{en ? 'Absent from the comparison file dated' : 'Ausente en el segundo corte del'} {fecha(b.comparado)}.</span>}
            {b.referencia && <span className="block font-mono text-[14px]">{en ? 'Initial SAT notice' : 'Oficio de presunción'}: {b.referencia}</span>}
            <span className="block text-[14px]">{b.actualizado && <>{en ? 'List updated' : 'Lista actualizada al'} {fecha(b.actualizado)} · </>}{en ? 'Data cut-off' : 'Corte de datos'}: {fecha(b.corte) || '—'}</span>
            {b.fuente === 'comprasmx-contratos' && <p>{en ? 'Supplier summary only. Some historical contracts were grouped by name without an original RFC. Verify each contract separately.' : 'Resumen por proveedor. Puede incluir contratos agrupados por nombre sin RFC original. Verifica cada contrato por separado.'}</p>}
          </li>
        ))}
      </ol>
      <h3 className="mt-5 !font-sans text-lg !font-semibold !tracking-normal">{en ? 'Timeline · newest first' : 'Cronología · lo más reciente primero'}</h3>
      {!fechas.length ? <p className="mt-2" data-sin-fechas>{en ? 'No event dates verified. A data cut-off is not an event.' : 'Sin fechas de hechos verificables. El corte de datos no es un hecho.'}</p> : (
        <ol className="mt-2 divide-y divide-dotted divide-electrico">
          {fechas.map((ev, n) => (
            <li key={n} className="grid gap-x-4 py-2 sm:grid-cols-[130px_1fr_auto]">
              <time className="font-mono text-[14px]" dateTime={ev.fecha}>{fecha(ev.fecha)}</time>
              <span>{en ? ev.en : ev.es}</span>
              <a className="liga" onClick={evidencia} href={`#evidencia-${ev.i + 1}`}>{en ? 'Source' : 'Fuente'} #{ev.i + 1}</a>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
