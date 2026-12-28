import Link from 'next/link';
import { pasos, rutaPagina } from '@/lib/paginas';
import s from './Lista.module.css';

/** «Anterior», los números y «Siguiente», en el vidrio claro del menú. Son ligas: sirve sin JavaScript. Llegan al inicio de la lista. */
export function Paginador({ actual, total }: { actual: number; total: number }) {
  if (total < 2) return null;
  const a = (n: number) => `${rutaPagina(n)}#ingenieria`;
  const vidrio = <><canvas aria-hidden="true" className={s.copia} /><span aria-hidden="true" className={s.vidrio} /></>;
  return (
    <nav aria-label="Páginas del blog" data-vidrio="paginador" className={s.paginas}>
      {actual > 1 && <Link href={a(actual - 1)} rel="prev" data-copia="" className={`${s.pieza} ${s.antes}`}>{vidrio}<span aria-hidden="true">←</span>Anterior</Link>}
      <ol data-copia="" className={`${s.pieza} ${s.numeros}`}>
        <li aria-hidden="true" className={s.fondo}>{vidrio}</li>
        {pasos(actual, total).map(({ n, solo }, i) =>
          n === null ? (
            <li key={i} aria-hidden="true" className={`${s.puntos} ${solo ? s[solo] : ''}`}>…</li>
          ) : (
            <li key={i} className={solo && s[solo]}>
              <Link href={a(n)} aria-label={`Página ${n}`} aria-current={n === actual ? 'page' : undefined}>{n}</Link>
            </li>
          ),
        )}
      </ol>
      {actual < total && <Link href={a(actual + 1)} rel="next" data-copia="" className={`${s.pieza} ${s.sigue}`}>{vidrio}Siguiente<span aria-hidden="true">→</span></Link>}
    </nav>
  );
}
