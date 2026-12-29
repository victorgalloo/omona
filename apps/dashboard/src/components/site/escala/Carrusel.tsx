'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { quieto } from '../latir';
import s from './Escala.module.css';

/** `forma`: `objeto` va completo a la derecha; `pantalla` se asoma por la esquina; `fondo` llena la tarjeta. `noche`: tarjeta negra. */
export type Pieza = { href: string; nombre: string; titulo: string; imagen: string; alta?: string; forma: 'objeto' | 'pantalla' | 'fondo'; noche?: boolean };

/**
 * Una pieza a la vez, de orilla a orilla. El reloj es la barra del nombre elegido: una animación de CSS de 8 s que, al llenarse, pasa a la
 * siguiente; frenarla es pausar esa animación, así que sigue donde iba. La pista es un scroll horizontal normal: el dedo la mueve sin
 * código. Se frena con el cursor, el foco del teclado o el dedo encima, fuera de pantalla y mientras la página baja; el botón la deja
 * detenida, y también quien desliza o elige con el dedo. Con movimiento reducido no avanza sola.
 */
export function Carrusel({ piezas }: { piezas: Pieza[] }) {
  const raiz = useRef<HTMLElement>(null);
  const pista = useRef<HTMLDivElement>(null);
  const nombres = useRef<HTMLDivElement>(null);
  const frenos = useRef(new Set<string>(['fuera']));
  const propio = useRef(0); // hasta cuándo el scroll de la pista es nuestro y no de un dedo
  const [cual, setCual] = useState(0);
  const [detenido, setDetenido] = useState(false);

  const frena = useCallback((motivo: string, si: boolean) => {
    frenos.current[si ? 'add' : 'delete'](motivo);
    if (raiz.current) raiz.current.dataset.frena = [...frenos.current].join(' ');
  }, []);
  useEffect(() => frena('boton', detenido), [detenido, frena]);

  const ir = useCallback((n: number) => {
    const k = (n + piezas.length) % piezas.length;
    const [p, tarjeta] = [pista.current, pista.current?.children[k] as HTMLElement | undefined];
    if (!p || !tarjeta) return;
    propio.current = performance.now() + 1200;
    // De la última a la primera (y al revés) no se regresa pasando por todas: la otra punta aparece en su lugar.
    const vuelta = n !== k;
    p.scrollTo({ left: tarjeta.offsetLeft - parseFloat(getComputedStyle(p).paddingLeft), behavior: vuelta || quieto() ? 'instant' : 'smooth' });
    if (vuelta && !quieto()) p.animate({ opacity: [0, 1] }, { duration: 500, easing: 'ease-out' });
    setCual(k);
  }, [piezas.length]);

  useEffect(() => {
    const [r, p] = [raiz.current, pista.current];
    if (!r || !p) return;
    let [baja, para] = [0, 0];
    const alBajar = () => { frena('baja', true); clearTimeout(baja); baja = window.setTimeout(() => frena('baja', false), 260); };
    // Al terminar de deslizar: la que quedó a la vista es la elegida.
    const alDeslizar = () => {
      clearTimeout(para);
      para = window.setTimeout(() => {
        if (performance.now() < propio.current) return;
        const orilla = p.scrollLeft + parseFloat(getComputedStyle(p).paddingLeft);
        const lejos = [...p.children].map((x) => Math.abs((x as HTMLElement).offsetLeft - orilla));
        const k = lejos.indexOf(Math.min(...lejos));
        setCual((antes) => { if (antes !== k) setDetenido(true); return k; });
      }, 120);
    };
    const vigia = new IntersectionObserver((xs) => frena('fuera', xs[xs.length - 1].intersectionRatio < 0.4), { threshold: [0, 0.4] }); // con el equipo ocupado llegan varios avisos juntos: vale el último
    vigia.observe(p);
    addEventListener('scroll', alBajar, { passive: true });
    p.addEventListener('scroll', alDeslizar, { passive: true });
    return () => { vigia.disconnect(); clearTimeout(baja); clearTimeout(para); removeEventListener('scroll', alBajar); p.removeEventListener('scroll', alDeslizar); };
  }, [frena]);

  // En celular los nombres no caben: la fila se corre para dejar a la vista el elegido.
  useEffect(() => {
    const [fila, boton] = [nombres.current, nombres.current?.children[cual] as HTMLElement | undefined];
    if (fila && boton) fila.scrollTo({ left: boton.offsetLeft - (fila.clientWidth - boton.offsetWidth) / 2, behavior: quieto() ? 'instant' : 'smooth' });
  }, [cual]);

  const tecla = (x: KeyboardEvent) => {
    const paso = { ArrowRight: 1, ArrowLeft: -1 }[x.key];
    if (!paso) return;
    x.preventDefault();
    const k = (cual + paso + piezas.length) % piezas.length;
    const lugar = [nombres, pista].find((z) => z.current?.contains(document.activeElement))?.current;
    ir(cual + paso);
    (lugar?.children[k] as HTMLElement | undefined)?.focus({ preventScroll: true });
  };
  const encima = {
    onPointerEnter: (x: PointerEvent) => { if (x.pointerType === 'mouse') frena('cursor', true); },
    onPointerLeave: () => { frena('cursor', false); frena('dedo', false); },
    onPointerDown: (x: PointerEvent) => { if (x.pointerType !== 'mouse') frena('dedo', true); },
    onPointerUp: () => frena('dedo', false),
    onPointerCancel: () => frena('dedo', false),
    onFocus: (x: React.FocusEvent) => { if (x.target.matches(':focus-visible')) frena('foco', true); },
    onBlur: () => frena('foco', false),
  };

  return (
    <section ref={raiz} className={s.carrusel} onKeyDown={tecla}>
      <div className={s.fila}>
        <div ref={nombres} className={s.nombres} {...encima}>
          {piezas.map(({ href, nombre }, i) => (
            <button key={href} type="button" aria-current={i === cual || undefined} onClick={(x) => { ir(i); if ((x.nativeEvent as unknown as PointerEvent).pointerType === 'touch') setDetenido(true); }}>
              {nombre}
              <span aria-hidden="true" className={s.barra}>{i === cual && <i onAnimationEnd={() => ir(cual + 1)} />}</span>
            </button>
          ))}
        </div>
        <div className={s.controles}>
          <button type="button" aria-label="Pausa" aria-pressed={detenido} className={s.pausa} onClick={() => setDetenido((x) => !x)}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d={detenido ? 'M8 5.5v13l10.500-6.500Z' : 'M9 6v12M15 6v12'} /></svg>
          </button>
          <button type="button" aria-label="Anterior" onClick={() => ir(cual - 1)}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12H4M11 5l-7 7 7 7" /></svg></button>
          <button type="button" aria-label="Siguiente" onClick={() => ir(cual + 1)}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16M13 5l7 7-7 7" /></svg></button>
        </div>
      </div>
      <div ref={pista} className={s.pista} {...encima}>
        {piezas.map(({ href, nombre, titulo, imagen, alta, forma, noche }, i) => (
          <a key={href} href={href} data-forma={forma} data-elegida={i === cual || undefined} data-tema={noche ? 'negro' : undefined} tabIndex={i === cual ? undefined : -1} className={s.tarjeta}
            onClick={(x: MouseEvent) => { if (i !== cual) { x.preventDefault(); ir(i); } }}>
            <picture>
              {alta && <source media="(max-width: 699px)" srcSet={alta} />}
              <img src={imagen} alt="" loading="lazy" decoding="async" draggable={false} />
            </picture>
            <span className={s.rotulo}>{nombre}</span>
            <h3>{titulo}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
