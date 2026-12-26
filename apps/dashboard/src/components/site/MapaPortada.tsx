'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Datos, Pais, TemaId } from '@/lib/mapaMunicipal';
import base from './Portada.module.css';
import s from './MapaPortada.module.css';

type Piezas = { Pais: typeof import('./MapaPais').MapaPais; Estado: typeof import('./MapaEstado').MapaEstado; cifras: typeof import('@/lib/mapaCifras'); pais: Pais; abiertos: string[] };
type Abierto = { d: Datos; s: string; tema: TemaId };

/**
 * El mapa de /datos/mapa, dentro de la portada: se elige estado, se toca y se busca aquí mismo. Las piezas bajan hasta que la sección se
 * acerca, y cada estado al abrirlo; mientras, el hueco ya mide lo que va a medir, para que nada brinque. Sin JavaScript queda la liga.
 */
export function MapaPortada() {
  const hueco = useRef<HTMLDivElement>(null);
  const [p, setP] = useState<Piezas | null>(null), [abierto, setAbierto] = useState<Abierto | null>(null), [tema, setTema] = useState<TemaId>('neg');

  useEffect(() => {
    if (!hueco.current) return;
    const vigia = new IntersectionObserver((xs) => {
      if (!xs.some((x) => x.isIntersecting)) return;
      vigia.disconnect();
      Promise.all([import('./MapaPais'), import('./MapaEstado'), import('@/lib/mapaCifras')])
        .then(async ([a, b, cifras]) => {
          const [pais, indice] = await Promise.all([cifras.cargaPais(), cifras.cargaIndice()]);
          setP({ Pais: a.MapaPais, Estado: b.MapaEstado, cifras, pais, abiertos: Object.keys(indice) });
        })
        .catch(() => { /* queda la liga a la página completa */ });
    }, { rootMargin: '1000px 0px' });
    vigia.observe(hueco.current);
    return () => vigia.disconnect();
  }, []);

  const abre = useCallback((x: { ent: string; slug: string; s?: string }, t: TemaId) => {
    if (!p) return;
    p.cifras.cargaEstado(x.ent).then(
      (d) => { setTema(t); setAbierto({ d, s: x.s ?? p.cifras.primero(d).s, tema: t }); },
      () => { window.location.href = `/datos/mapa/${x.slug}${x.s ? `/${x.s}` : ''}`; },
    );
  }, [p]);

  return (
    <section id="mapa" className={s.seccion}>
      <div className={base.marco}>
        <div className={base.texto}>
          <p className={base.autor}><a href="/datos">Datos MX</a> · Mapa por municipio</p>
          <h3>Así está tu municipio</h3>
          <p>Búscalo por nombre o toca tu estado en el mapa.</p>
        </div>
        <div ref={hueco} className={s.hueco} data-listo={p ? '' : undefined}>
          {p && !abierto && <p.Pais pais={p.pais} abiertos={p.abiertos} tema={tema} enPortada alEstado={abre} />}
          {p && abierto && (
            <>
              <button type="button" className={s.volver} onClick={() => setAbierto(null)}>Volver a todo México</button>
              <p.Estado
                key={`${abierto.d.ent}/${abierto.s}`} marco={p.cifras.marcoDe(abierto.d)} inicial={abierto.d.municipios.find((m) => m.s === abierto.s) ?? p.cifras.primero(abierto.d)}
                estados={p.pais.estados} titular="h4" tema={abierto.tema} enPortada alEstado={abre}
              />
            </>
          )}
        </div>
        <a className={`btn-fill ${base.boton}`} href="/datos/mapa">Ver el mapa completo</a>
      </div>
    </section>
  );
}
