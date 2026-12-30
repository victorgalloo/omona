'use client';

import { useEffect, useRef, useState } from 'react';
import type { Tema } from '../Ritmo';
import { ARCHIVO, AVANCE, CONTROL, EN_PALABRAS, ISO, MOMENTOS, PUENTE, PUNTOS, ROTULOS, SOC2, type Momento } from './demoPlataforma';
import s from './DemoPlataforma.module.css';

const N = (m: Momento) => MOMENTOS.findIndex(([x]) => x === m);
const FIN = MOMENTOS.length - 1;
const Hecho = () => <svg aria-hidden="true" viewBox="0 0 18 18"><path d="M4 9.5l3.2 3.2L14 5.8" /></svg>;

/**
 * La plataforma trabajando sola, en HTML: qué atender primero, qué falta, la revisión de la evidencia y el control listo. Un reloj pasa de un
 * momento a otro y el CSS hace la transición. Se detiene con el botón, fuera de pantalla y con la pestaña oculta. Con movimiento reducido queda
 * quieto en el resultado. No recibe datos: lo de adentro es dibujo, y a los lectores de pantalla se les cuenta una sola vez.
 */
export function DemoPlataforma({ tema = 'blanco' }: { tema?: Tema }) {
  const raiz = useRef<HTMLElement>(null);
  const resta = useRef<number>(MOMENTOS[0][1]);
  const [m, setM] = useState(0);
  const [detenido, setDetenido] = useState(false);
  const [seVe, setSeVe] = useState(false);
  const [fijo, setFijo] = useState(false);

  useEffect(() => {
    const r = raiz.current;
    if (!r) return;
    let dentro = false;
    const mirar = () => setSeVe(dentro && !document.hidden);
    const vigia = new IntersectionObserver((xs) => { dentro = xs[xs.length - 1].intersectionRatio >= 0.3; mirar(); }, { threshold: [0, 0.3] });
    vigia.observe(r);
    document.addEventListener('visibilitychange', mirar);
    const calma = matchMedia('(prefers-reduced-motion: reduce)');
    const alCalmar = () => { setFijo(calma.matches); if (calma.matches) setM(FIN); };
    alCalmar();
    calma.addEventListener('change', alCalmar);
    return () => { vigia.disconnect(); document.removeEventListener('visibilitychange', mirar); calma.removeEventListener('change', alCalmar); };
  }, []);

  const corre = seVe && !detenido && !fijo;
  useEffect(() => {
    if (!corre) return;
    const desde = performance.now();
    let paso = false;
    const reloj = setTimeout(() => {
      paso = true;
      const sigue = (m + 1) % MOMENTOS.length;
      resta.current = MOMENTOS[sigue][1];
      setM(sigue);
    }, resta.current);
    // Al pausar guarda lo que le faltaba a este momento, para seguir donde iba.
    return () => { clearTimeout(reloj); if (!paso) resta.current = Math.max(0, resta.current - (performance.now() - desde)); };
  }, [corre, m]);

  const va = (x: Momento) => m >= N(x);
  const pantalla = va('listo') ? 3 : va('leyendo') ? 2 : va('control') ? 1 : 0;
  const boton = (texto: string, cual: 'inicio' | 'control') => (
    <span className={s.boton} data-apunta={m === N(`apunta-${cual}`) || m === N(`oprime-${cual}`) || undefined} data-oprime={m === N(`oprime-${cual}`) || undefined}>
      {texto}<svg viewBox="0 0 24 24" className={s.cursor}><path d="M5 3l14 8.500-6.200 1.500L9.500 19Z" /></svg>
    </span>
  );
  const ver = (n: number) => ({ className: s.pantalla, 'data-ve': n === pantalla || undefined });
  const soc2 = AVANCE.soc2 + (va('suma') ? 1 : 0);

  return (
    <figure ref={raiz} data-tema={tema} data-demo={MOMENTOS[m][0]} className={s.demo}>
      <p className="sr-only">{EN_PALABRAS}</p>
      <div aria-hidden="true" className={s.app}>
        <p className={s.puente}>{PUENTE}</p>
        <div className={s.cabeza}>
          <b>Omona</b><span>Controles</span><span>Empresa ficticia</span>
        </div>
        <div className={s.escena}>
          <div {...ver(0)}>
            <p className={`${s.titulo} ${s.grande}`}><span>Atiende primero:</span> {CONTROL.titulo}</p>
            <p className={s.media}>Falta demostrar esto: {CONTROL.pide}</p>
            <p className={s.menor}>Responsable: {CONTROL.responsable}</p>
            {boton('Ver qué hacer', 'inicio')}
          </div>
          <div {...ver(1)}>
            <p className={s.titulo}>{CONTROL.titulo}</p>
            <p className={s.menor}>Evidencia: 1 de 2.</p>
            <ul>
              <li><span>{CONTROL.evidencias[0]}</span><b><Hecho />Agregada</b></li>
              <li><span>{CONTROL.evidencias[1]}</span><b>Falta</b></li>
            </ul>
            {boton('Agregar evidencia', 'control')}
          </div>
          <div {...ver(2)}>
            <p className={s.archivo}><b>{ARCHIVO}</b><span>{va('espera') ? 'Se puede usar' : 'Leyendo'}</span></p>
            <ul className={s.puntos}>
              {PUNTOS.map((x, i) => <li key={x} data-ancho={i === 3 ? '' : undefined} data-ve={m >= N('punto-1') + i || undefined}><Hecho /><span>{x}</span></li>)}
            </ul>
            <p className={s.turno} data-ve={va('espera') || undefined}><span>Otra persona de tu empresa la revisa</span><b>{va('aprobada') ? <><Hecho />La aprobó Rosa</> : 'Le toca a Rosa'}</b></p>
          </div>
          <div {...ver(3)}>
            <p className={s.listo}><Hecho />Listo</p>
            <p className={s.titulo}>{CONTROL.titulo}</p>
            <p>Tiene evidencia vigente y revisada.</p>
            <div className={s.iso} data-ve={va('suma') || undefined}>
              <p>La misma evidencia también cuenta, en parte, para ISO 27001:</p>
              <ul>{ISO.map((x) => <li key={x}><span>{x}</span><b>En parte</b></li>)}</ul>
            </div>
          </div>
        </div>
        <div className={s.avance}>
          <p><b>Tu preparación para SOC 2</b></p>
          <p className={s.menor}>{SOC2.join(' ')}</p>
          <p data-sube={va('suma') || undefined}><b>{soc2} de {AVANCE.de}</b> controles listos</p>
          <i style={{ '--va': `${(100 * AVANCE.soc2) / AVANCE.de}%`, '--mas': `${100 / AVANCE.de}%` } as React.CSSProperties} data-sube={va('suma') || undefined} />
          <p><b>{AVANCE.iso} de {AVANCE.de}</b> puntos que agrega ISO 27001</p>
          <i style={{ '--va': `${(100 * AVANCE.iso) / AVANCE.de}%` } as React.CSSProperties} />
        </div>
      </div>
      <figcaption className={s.pie}>
        <span>{ROTULOS[0]}</span><span>{ROTULOS[1]}</span>
        {!fijo && (
          <button type="button" aria-label={detenido ? 'Seguir con el ejemplo' : 'Pausar el ejemplo'} onClick={() => setDetenido((x) => !x)}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d={detenido ? 'M8 5.5v13l10.500-6.500Z' : 'M9 6v12M15 6v12'} /></svg>
          </button>
        )}
      </figcaption>
    </figure>
  );
}
