'use client';

import { useState } from 'react';

/**
 * Botón «Copiar» de cada instrucción del curso (/cursos/prompts y /cursos/biblioteca). Copia el texto que recibe;
 * si el navegador no deja usar el portapapeles, selecciona el bloque para que se copie a mano.
 */
export function BotonCopiar({ texto, para, lang = 'es' }: { texto: string; para: string; lang?: 'es' | 'en' }) {
  const [estado, setEstado] = useState<'listo' | 'copiado' | 'mano'>('listo');

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado('copiado');
    } catch {
      const el = document.getElementById(para);
      if (el) {
        const r = document.createRange();
        r.selectNodeContents(el);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(r);
      }
      setEstado('mano');
    }
    window.setTimeout(() => setEstado('listo'), 2500);
  }

  return (
    <button
      type="button"
      onClick={copiar}
      aria-controls={para}
      data-copiar={para}
      className="btn-ghost shrink-0 !px-4 !py-2 text-base"
    >
      <span aria-live="polite">{lang === 'en' ? (estado === 'copiado' ? 'Copied ✓' : estado === 'mano' ? 'Selected: copy it' : 'Copy') : estado === 'copiado' ? 'Copiado ✓' : estado === 'mano' ? 'Ya está seleccionado: cópialo' : 'Copiar'}</span>
    </button>
  );
}
