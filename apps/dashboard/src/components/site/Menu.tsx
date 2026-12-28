'use client';

import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/shared/Logo';
import { DIRECTAS, GRUPOS, type Pagina } from '@/lib/secciones';
import { DIRECTAS_EN, GRUPOS_EN } from '@/lib/seccionesEn';
import { doblaLuz, mapaDeLente } from './lente';
import s from './Menu.module.css';

/** Pixeles del filo que doblan la luz. */
const ORILLA = 26;

/** Abre lo plegado que contiene el ancla de la dirección y la deja a la vista: `/#planes` y las demás llegan de todo el sitio. */
function abrirAncla(alLlegar?: boolean) {
  const x = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  let abrio = false;
  for (let d = x?.closest('details'); d; d = d.parentElement?.closest('details')) {
    if (!d.open) abrio = d.open = true;
  }
  // Un ancla puede ser un contenedor sin caja propia (`display: contents`): se va a su encabezado.
  const meta = x?.getClientRects().length ? x : x?.firstElementChild;
  if (!meta) return;
  if (!alLlegar) { if (abrio) meta.scrollIntoView(); return; }
  // Al llegar, el navegador ya viene bajando con suavidad y un solo salto arrastra lo que le faltaba: se repite unos cuadros.
  const fijar = (veces: number) => { meta.scrollIntoView({ behavior: 'instant' }); if (veces) requestAnimationFrame(() => fijar(veces - 1)); };
  fijar(6);
}

/**
 * El menú de todo el sitio público (las páginas interiores lo reciben de `Encabezado.tsx`): una barra de vidrio que acompaña al bajar y se estira hacia abajo con todas las páginas. El vidrio es una sola
 * pieza (`.vidrio`) que cambia de alto; las animaciones de la página se detienen mientras está abierto (`latir.ts`). Toma la tinta del
 * fondo que tiene detrás. El panel se arma en el navegador: en el HTML iba antes del titular y lo retrasaba. Sin JavaScript, el botón es
 * una liga a esas mismas páginas (el directorio de la portada; en inglés, el pie). `secciones`: las anclas de la página, si las lleva;
 * entonces las páginas a la vista son menos, para que quepan. `lang`: en inglés cambian los rótulos y las ligas, no la interfaz.
 */
const SIN: Pagina[] = [];
const TEXTOS = {
  es: { menu: 'Menú', cerrar: 'Cerrar', secciones: 'Secciones', principal: 'Principal', vista: 'A la vista', todas: 'Todas las páginas', sinJs: '/#todo', directas: DIRECTAS, grupos: GRUPOS },
  // La portada es en español: sin JavaScript, el botón baja a las ligas en inglés del pie.
  en: { menu: 'Menu', cerrar: 'Close', secciones: 'Sections', principal: 'Main', vista: 'At a glance', todas: 'All pages', sinJs: '#in-english', directas: DIRECTAS_EN, grupos: GRUPOS_EN },
};
export function Menu({ secciones: suyas = SIN, lang = 'es' }: { secciones?: Pagina[]; lang?: 'es' | 'en' }) {
  const t = TEXTOS[lang];
  const directas = suyas.length ? t.directas.slice(2) : t.directas;
  const fichas = suyas.length ? [...suyas, ...t.directas.slice(1)] : t.directas;
  const barra = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const [listo, setListo] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [ancho, setAncho] = useState(false);
  const [grupo, setGrupo] = useState<string | null>(null);
  const [lente, setLente] = useState<{ mapa: string; w: number; h: number } | null>(null);

  // El fondo que toca y la sección en la que va. Las posiciones se miden cuando cambia el alto; al bajar solo se comparan números.
  useEffect(() => {
    const b = barra.current;
    if (!b) return;
    setListo(true);
    let claros: [number, number][] = [];
    let secciones: { liga: Element; de: number; a: number }[] = [];
    let cuadro = 0;
    const poner = () => {
      cuadro = 0;
      const y = scrollY + 40;
      const tema = claros.some(([de, a]) => y >= de && y < a) ? 'blanco' : 'negro';
      if (b.dataset.tema !== tema) b.dataset.tema = tema;
      const medio = scrollY + innerHeight * 0.45;
      for (const { liga, de, a } of secciones) {
        const aqui = medio >= de && medio < a;
        if (liga.hasAttribute('aria-current') !== aqui) liga.toggleAttribute('aria-current', aqui);
        if (aqui) liga.setAttribute('aria-current', 'true');
      }
    };
    const medir = () => {
      // El arco de luz entre negro y blanco: el cambio de tinta va a la mitad.
      const mitad = (x: Element | null) => { const c = x?.getBoundingClientRect(); return c && c.top + scrollY + c.height * 0.46; };
      claros = [...document.querySelectorAll('main [data-tema="blanco"]')].map((x) => [
        mitad(x.querySelector('[data-arco="amanece"]')) ?? 0,
        mitad(x.querySelector('[data-arco="anochece"]')) ?? Infinity,
      ]);
      secciones = suyas.flatMap(({ href }) => {
        const c = href.startsWith('#') && document.getElementById(href.slice(1))?.getBoundingClientRect();
        return c ? [...b.querySelectorAll(`a[href="${href}"]`)].map((liga) => ({ liga, de: c.top + scrollY, a: c.bottom + scrollY })) : [];
      });
      poner();
    };
    const alBajar = () => { cuadro ||= requestAnimationFrame(poner); };
    const alTocar = (e: MouseEvent) => { if ((e.target as Element).closest?.('a[href*="#"]')) setTimeout(abrirAncla); };
    const alCambiar = () => abrirAncla();
    const talla = new ResizeObserver(medir);
    talla.observe(document.body);
    addEventListener('scroll', alBajar, { passive: true });
    addEventListener('hashchange', alCambiar);
    document.addEventListener('click', alTocar);
    abrirAncla(true);
    return () => {
      cancelAnimationFrame(cuadro);
      talla.disconnect();
      removeEventListener('scroll', alBajar);
      removeEventListener('hashchange', alCambiar);
      document.removeEventListener('click', alTocar);
    };
  }, [suyas]);

  // Con ancho de sobra los grupos van en columnas; en celular, uno a la vez.
  useEffect(() => {
    const m = matchMedia('(min-width: 720px)');
    const ver = () => setAncho(m.matches);
    ver();
    m.addEventListener('change', ver);
    return () => m.removeEventListener('change', ver);
  }, []);

  // El vidrio abierto mide la barra más el panel; el filo se dibuja a la medida de la barra.
  useEffect(() => {
    const [b, p] = [barra.current, panel.current];
    if (!b || !p) return;
    const talla = new ResizeObserver(() => {
      b.style.setProperty('--alto-panel', `${p.offsetHeight}px`);
      const [w, h] = [b.offsetWidth, b.offsetHeight];
      if (doblaLuz()) setLente((x) => (x?.w === w && x.h === h ? x : { w, h, mapa: mapaDeLente(w, h, h / 2, ORILLA) }));
    });
    talla.observe(p);
    talla.observe(b);
    return () => talla.disconnect();
  }, [listo]);

  useEffect(() => {
    if (!abierto) return;
    const raiz = document.documentElement;
    raiz.dataset.menu = '';
    const de = scrollY;
    const cerrar = () => setAbierto(false);
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') { cerrar(); boton.current?.focus(); } };
    const fuera = (e: Event) => { if (!barra.current?.contains(e.target as Node)) cerrar(); };
    const alBajar = () => { if (Math.abs(scrollY - de) > 60) cerrar(); };
    addEventListener('keydown', tecla);
    addEventListener('focusin', fuera);
    addEventListener('scroll', alBajar, { passive: true });
    return () => {
      delete raiz.dataset.menu;
      removeEventListener('keydown', tecla);
      removeEventListener('focusin', fuera);
      removeEventListener('scroll', alBajar);
    };
  }, [abierto]);

  const rotulo = (
    <>
      <span className={s.palabras}><span aria-hidden={abierto}>{t.menu}</span><span aria-hidden={!abierto}>{t.cerrar}</span></span>
      <span aria-hidden="true" className={s.rayas} />
    </>
  );

  return (
    <>
      <div aria-hidden="true" className={s.telon} data-abierto={abierto || undefined} onClick={() => setAbierto(false)} />
      <header ref={barra} data-tema="negro" data-abierto={abierto || undefined} className={s.barra} onClick={(e) => { if ((e.target as Element).closest('a')) setAbierto(false); }}>
        {lente && (
          <svg aria-hidden="true" width="0" height="0" className={s.filtro}>
            <filter id="lente" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
              <feImage href={lente.mapa} x="0" y="0" width={lente.w} height={lente.h} result="mapa" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="suave" />
              <feDisplacementMap in="suave" in2="mapa" scale="70" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </svg>
        )}
        <div aria-hidden="true" className={s.vidrio} data-lente={(lente && !abierto) || undefined} />
        <div className={s.fila}>
          <a href="/" className={s.marca}><Logo />omona</a>
          {suyas.length > 0 && <nav aria-label={t.secciones} className={s.secciones}>{suyas.map((x) => <a key={x.href} href={x.href}>{x.label}</a>)}</nav>}
          <nav aria-label={t.principal} className={s.directas}>{directas.map((x) => <a key={x.href} href={x.href}>{x.label}</a>)}</nav>
          {listo ? (
            <button ref={boton} type="button" className={s.boton} aria-expanded={abierto} aria-controls="menu-paginas" onClick={() => setAbierto(!abierto)}>{rotulo}</button>
          ) : (
            <a href={t.sinJs} className={s.boton}>{rotulo}</a>
          )}
        </div>
        {listo && (
          <div ref={panel} id="menu-paginas" className={s.panel}>
            <nav aria-label={t.vista} className={s.fichas}>{fichas.map((x) => <a key={x.href} href={x.href}>{x.label}</a>)}</nav>
            <nav aria-label={t.todas} className={s.grupos}>
              {t.grupos.map(({ titulo, paginas }) => (
                <div key={titulo} className={s.grupo} data-abierto={grupo === titulo || undefined}>
                  {ancho ? (
                    <h2 className={s.titulo}>{titulo}</h2>
                  ) : (
                    <h2><button type="button" className={s.titulo} aria-expanded={grupo === titulo} onClick={() => setGrupo(grupo === titulo ? null : titulo)}>{titulo}</button></h2>
                  )}
                  <ul>{paginas.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
                </div>
              ))}
              <div className={s.grupo}><h2><a href="/blog" className={s.titulo}>Blog →</a></h2></div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
