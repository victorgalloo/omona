import type { ReactNode } from 'react';
import { EJEMPLO } from '@/lib/guiasPentest';
import base from './Portada.module.css';
import s from './Pentest.module.css';

const { reporte: r, rotulo } = EJEMPLO;

/** Una hoja del reporte. El rótulo EJEMPLO se queda pegado arriba mientras la hoja esté a la vista. */
function Hoja({ que, titulo, children }: { que: string; titulo: string; children: ReactNode }) {
  return (
    <article className={s.hoja}>
      <p className={s.rotulo}><b>{rotulo}</b> · {que}</p>
      <h3>{titulo}</h3>
      {children}
    </article>
  );
}

function Partes({ partes }: { partes: string[][] }) {
  return <>{partes.map(([que, dice]) => <p key={que} className={s.parte}><b>{que}</b> <span>{dice}</span></p>)}</>;
}

/** El reporte completo de una empresa inventada: el mismo texto de la plantilla de Word (`scripts/reporte-ejemplo.py`). */
export function ReporteEjemplo() {
  return (
    <section id="reporte" className={s.seccion}>
      <div className={`${base.marco} ${s.par}`}>
        <h2>El reporte, hoja por hoja</h2>
        <div className={s.hojas}>
          <Hoja que={r.empresa} titulo={r.resumen.titulo}>{r.resumen.parrafos.map((t) => <p key={t} className={s.llana}>{t}</p>)}</Hoja>
          <Hoja que="Alcance" titulo={r.alcance.titulo}><Partes partes={r.alcance.puntos} /></Hoja>
          <Hoja que="Gravedad" titulo={r.gravedad.titulo}><p className={s.llana}>{r.gravedad.intro}</p><Partes partes={r.gravedad.puntos} /></Hoja>
          {r.fallas.map((f) => <Hoja key={f.falla} que={f.gravedad} titulo={f.falla}><Partes partes={f.partes} /></Hoja>)}
          <Hoja que="Límites" titulo={r.fuera.titulo}><Partes partes={r.fuera.puntos} /></Hoja>
        </div>
      </div>
    </section>
  );
}
