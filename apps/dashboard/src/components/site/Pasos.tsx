import Link from 'next/link';
import { PASOS } from '@/lib/portada';

/**
 * «Qué hacemos, en tres pasos» (12-dic-2026): la portada (con rótulo y h2) y /seguridad · /en/security (sin
 * encabezado: su h1 ya dice «en tres pasos»). Tres carteles en fila desde 1024 px, apilados en celular; cada uno es un
 * panel blanco con marco eléctrico de 1 px: «#1 · Gratis», el titular grande en la condensada, la frase, el precio
 * solo en el #2 (el publicado del kit, tal cual) y UN botón al pie. Estáticos: sin carrusel.
 * En inglés el #1 baja a `#diagnostico` (el campo de /en/security), el #2 liga a /en/wire-fraud-protection-kit y el #3
 * a /en/security/authorization. En /seguridad el #1 baja a `#diagnostico`. Textos en `PASOS` (lib/portada.ts).
 */
export function Pasos({ lang = 'es', encabezado = true, anclaCampo }: { lang?: 'es' | 'en'; encabezado?: boolean; anclaCampo?: string }) {
  const pasos = PASOS[lang].pasos;
  return (
    <section
      data-seccion="pasos"
      id="pasos"
      aria-labelledby={encabezado ? 'pasos-h' : undefined}
      aria-label={encabezado ? undefined : lang === 'en' ? 'Three steps' : 'Tres pasos'}
      className={`scroll-mt-24 ${encabezado ? 'pb-[calc(var(--section-gap)/2)] pt-[var(--section-gap)]' : ''}`}
    >
      <div className={encabezado ? 'mx-auto w-full max-w-[1280px] px-6 lg:px-12' : ''}>
        {encabezado && lang === 'es' ? (
          <>
            <p className="sello">{PASOS.es.rotulo}</p>
            <h2 id="pasos-h" className="mt-3 text-balance text-titular">
              {PASOS.es.titular}
            </h2>
          </>
        ) : null}
        <ol className={`grid gap-5 lg:grid-cols-3 ${encabezado ? 'mt-10' : ''}`}>
          {pasos.map((p, i) => {
            const href = i === 0 && anclaCampo ? anclaCampo : p.boton.href;
            const interna = href.startsWith('/');
            return (
              <li key={p.rotulo} className="tarjeta-blanca flex flex-col p-6 sm:p-7">
                <p className="paso-num text-electrico">{p.rotulo}</p>
                <h3 className="titular-cartel mt-4 text-balance text-[length:clamp(36px,3.4vw,48px)] text-obsidian">{p.titular}</h3>
                <p className="mt-4 text-pretty text-[18px] leading-[1.5] text-obsidian">{p.frase}</p>
                {p.precio ? <p className="mt-4 font-mono text-[16px] font-medium tabular-nums text-obsidian">{p.precio}</p> : null}
                <div className="mt-auto pt-6">
                  {interna ? (
                    <Link href={href} className="btn-fill">
                      {p.boton.label}
                    </Link>
                  ) : (
                    <a href={href} className="btn-fill">
                      {p.boton.label}
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
