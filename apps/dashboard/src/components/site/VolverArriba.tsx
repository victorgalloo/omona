'use client';

import { useEffect, useRef, useState } from 'react';
import { VidrioFlotante } from './Flotante';
import f from './Flotante.module.css';
import { quieto } from './latir';

/**
 * «Volver arriba», encima del botón de WhatsApp (Fer, 28-dic-2026). Sale al bajar cinco pantallas; con `tras`, al dejar atrás ese elemento:
 * la lista del blog trae cinco notas por página y nunca llega a cinco pantallas.
 */
export function VolverArriba({ tras, lang = 'es' }: { tras?: string; lang?: 'es' | 'en' }) {
  const boton = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const rotulo = lang === 'en' ? 'Back to top' : 'Volver arriba';

  useEffect(() => {
    let [desde, cuadro] = [Infinity, 0];
    const poner = () => { cuadro = 0; setVisible(scrollY >= desde); };
    const medir = () => {
      const x = tras ? document.querySelector(tras) : null;
      // 76: lo que ocupa el menú. La nota ya quedó atrás cuando pasa debajo de él.
      desde = x ? x.getBoundingClientRect().bottom + scrollY - 76 : innerHeight * 5;
      poner();
    };
    const alBajar = () => { cuadro ||= requestAnimationFrame(poner); };
    const talla = new ResizeObserver(medir);
    talla.observe(document.body);
    addEventListener('scroll', alBajar, { passive: true });
    return () => { cancelAnimationFrame(cuadro); talla.disconnect(); removeEventListener('scroll', alBajar); };
  }, [tras]);

  const subir = () => {
    // El foco se va arriba con la vista: quien usa teclado o lector sigue desde el título.
    const titulo = document.querySelector<HTMLElement>('main h1');
    if (titulo) { titulo.tabIndex = -1; titulo.focus({ preventScroll: true }); }
    scrollTo({ top: 0, behavior: quieto() ? 'instant' : 'smooth' });
  };

  return (
    <button ref={boton} type="button" aria-label={rotulo} title={rotulo} data-flotante="arriba" data-visible={visible || undefined} data-evento="volver-arriba" className={`${f.flotante} ${f.arriba}`} onClick={subir}>
      <VidrioFlotante de={boton} />
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20V4M5 11l7-7 7 7" />
      </svg>
    </button>
  );
}
