'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Los tres productos del héroe como UNA pieza (Victor, 12-dic-2026: «Coloca los 3 mejores productos en el header…
 * con el estilo de nous research justo para las animaciones»; 12:33: «Recuerda mucho con el estilo de las ads de
 * Facebook de nous research»). Renglones a la izquierda (número, nombre, precio) y, a la derecha en escritorio o debajo
 * en celular, el elegido como una pieza de la serie de anuncios: ceja, titular condensado, su frase, UN botón (su liga)
 * con el precio al lado y su grabado.
 *
 * Movimiento (leído de nousresearch.com, `~/.hermes/omona/diseno/2026-12-12-header-productos/ref-nous.md`):
 * - Nada entra animado al cargar: el HTML del servidor trae el primer producto completo y visible.
 * - Un solo ciclo lento: cada producto se queda 7 s; el avance es una raya de 1 px que se llena de izquierda a derecha
 *   (`.hp-avance`, `background-size`). Cuando termina, pasa al siguiente (`animationend`, sin temporizadores).
 * - Al cambiar, ceja, titular, frase y botón suben 8 px y aparecen en 480 ms con `cubic-bezier(0,0,.2,1)`, 45 ms uno
 *   tras otro (el escalonado de la referencia); el grabado llega en 900 ms y crece 3 % muy despacio mientras dura su
 *   turno (el «aire vivo» lento de la referencia, sin bucle nervioso).
 * - Se detiene con el cursor encima, con el foco dentro o con la pestaña oculta; con `prefers-reduced-motion` no rota
 *   nunca (todo quieto, el primero abierto, los otros con un clic).
 * - Sin JavaScript los renglones son `<input type="radio">` + `<label>` y el CSS (`:has`) cambia el panel: se lee todo.
 */
export type ProductoHero = {
  id: string;
  nombre: string;
  linea: string;
  precio: string | null;
  /** El precio en corto, bajo el nombre del renglón (escritorio). */
  precioCorto: string;
  liga: { href: string; label: string };
  /** La frase tal como se pinta (la `linea`, o el dato con sus cifras en 600 y su fuente). */
  frase: ReactNode;
  /** Ceja de una o dos palabras, como en los anuncios. */
  ceja: string;
  /** El grabado del producto (papel en 255, para lienzo blanco). */
  arte: { src: string; ancho: number; alto: number };
};

export function HeroProductos({ productos, rotulo }: { productos: ProductoHero[]; rotulo: string }) {
  const raiz = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState(0);
  const [auto, setAuto] = useState(false);
  const [movido, setMovido] = useState(false);
  const [pausa, setPausa] = useState(false);
  const [oculta, setOculta] = useState(false);

  // El ciclo solo se enciende en el navegador y si la persona no pidió menos movimiento.
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const poner = () => setAuto(!mq.matches);
    poner();
    mq.addEventListener('change', poner);
    const vis = () => setOculta(document.hidden);
    document.addEventListener('visibilitychange', vis);
    return () => {
      mq.removeEventListener('change', poner);
      document.removeEventListener('visibilitychange', vis);
    };
  }, []);

  const elegir = (i: number, porMano: boolean) => {
    setActivo(i);
    setMovido(true);
    if (porMano) setPausa(true);
  };

  const n = productos.length;
  return (
    <div
      ref={raiz}
      className="hp"
      data-hp=""
      data-auto={auto ? '' : undefined}
      data-movido={movido ? '' : undefined}
      data-pausa={pausa || oculta ? '' : undefined}
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => {
        if (!raiz.current?.contains(document.activeElement)) setPausa(false);
      }}
      onFocus={() => setPausa(true)}
      onBlur={(e) => {
        if (!raiz.current?.contains(e.relatedTarget as Node | null)) setPausa(false);
      }}
    >
      <div role="radiogroup" aria-label={rotulo} className="hp-filas">
        {productos.map((p, i) => (
          <label key={p.id} className="hp-fila" data-i={i}>
            <input
              type="radio"
              name="hp-producto"
              value={i}
              checked={activo === i}
              onChange={() => elegir(i, true)}
              className="sr-only"
            />
            <span className="hp-num" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="hp-nombre">
              {p.nombre}
              <span className="hp-precio-fila">{p.precioCorto}</span>
            </span>
            <span className="hp-flecha" aria-hidden>
              →
            </span>
            <span
              className="hp-avance"
              aria-hidden
              onAnimationEnd={() => {
                if (activo === i) elegir((i + 1) % n, false);
              }}
            />
          </label>
        ))}
      </div>
      <div className="hp-paneles">
        {productos.map((p, i) => (
          <div key={p.id} className="hp-panel" data-i={i} aria-hidden={activo === i ? undefined : true}>
            {/* Como las piezas de la serie de anuncios: ceja, titular condensado, una frase, un botón y el grabado. */}
            <div className="hp-texto">
              <p className="sello hp-ceja">{p.ceja}</p>
              <p className="hp-titular">{p.nombre}</p>
              <p className="hp-linea">{p.frase}</p>
              <p className="hp-accion">
                <a href={p.liga.href} className="btn-fill hp-boton" tabIndex={activo === i ? undefined : -1}>
                  {p.liga.label} <span aria-hidden>→</span>
                </a>
                {p.precio ? <span className="hp-precio-panel">{p.precio}</span> : null}
              </p>
            </div>
            <div className="hp-arte" aria-hidden>
              <Image
                src={p.arte.src}
                alt=""
                width={p.arte.ancho}
                height={p.arte.alto}
                sizes="(min-width: 1024px) 300px, 62vw"
                priority={i === 0}
                draggable={false}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Lo que queda del héroe ABAJO del pliegue (el iceberg, el caso) aparece al llegar, como en la referencia: sube 8 px
 * en 480 ms. Solo se marca lo que al cargar está debajo de la ventana; lo que ya se ve nunca se oculta. El arte
 * (`[data-paralaje]`) se corre ±14 px según su distancia al centro de la ventana. Todo se apaga con menos movimiento.
 */
export function RevelarAbajo() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const abajo = [...document.querySelectorAll<HTMLElement>('[data-revelar]')].filter(
      (el) => el.getBoundingClientRect().top >= innerHeight - 24,
    );
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es)
          if (e.isIntersecting) {
            e.target.removeAttribute('data-pendiente');
            io.unobserve(e.target);
          }
      },
      { threshold: 0.01, rootMargin: '0px 0px -24px 0px' },
    );
    for (const el of abajo) {
      el.setAttribute('data-pendiente', '');
      io.observe(el);
    }
    const arte = [...document.querySelectorAll<HTMLElement>('[data-paralaje]')];
    let cuadro = 0;
    const mover = () => {
      cuadro = 0;
      const h = innerHeight;
      for (const el of arte) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > h + 100) continue;
        const d = Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / ((h + r.height) / 2)));
        el.style.setProperty('--hp-corre', `${(-d * Math.min(14, 0.035 * r.height)).toFixed(2)}px`);
      }
    };
    const pedir = () => {
      if (!cuadro) cuadro = requestAnimationFrame(mover);
    };
    mover();
    addEventListener('scroll', pedir, { passive: true });
    addEventListener('resize', pedir);
    return () => {
      io.disconnect();
      removeEventListener('scroll', pedir);
      removeEventListener('resize', pedir);
      if (cuadro) cancelAnimationFrame(cuadro);
      for (const el of abajo) el.removeAttribute('data-pendiente');
      for (const el of arte) el.style.removeProperty('--hp-corre');
    };
  }, []);
  return null;
}
