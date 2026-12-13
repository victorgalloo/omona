import Link from 'next/link';
import { HERO_SEG, HERO_SEG_EN, PASOS, PRUEBA_OFERTA } from '@/lib/portada';
import { OFERTA, agenda } from '@/lib/oferta';
import { DiagnosticoSaaS } from './DiagnosticoSaaS';

/**
 * Los pasos de la oferta para startups (corrida 12, 12-dic-2026; antes «#1 Gratis / #2 Kit / #3 A fondo»): la portada
 * (con rótulo y h2) y /seguridad · /en/security (sin encabezado, dentro de su héroe eléctrico). Cuatro carteles: en fila
 * desde 1280 px, de dos en dos desde 768 y apilados en celular; cada uno con su número, el titular en la condensada y
 * la frase. Sin precios ni plazos: debajo, en la portada, el botón (agendar la videollamada) junto a la nota de que la
 * cotización llega después del #1; en /seguridad solo la nota (su botón está arriba, en el héroe). El #2 liga a la
 * autorización en línea. La prueba va en una frase (no una cifra suelta, que junto a la oferta se leía como precio).
 * Debajo, en dos columnas: la prueba (una frase con su fuente y la credencial) y el verificador gratis del dominio como
 * opción secundaria (`verificador` = su ancla: `verificador` en la portada, `diagnostico` en /seguridad). Textos en
 * `PASOS` y `PRUEBA_OFERTA` (lib/portada.ts).
 */
export function Pasos({ lang = 'es', encabezado = true, verificador }: { lang?: 'es' | 'en'; encabezado?: boolean; verificador?: string }) {
  const { pasos, nota } = PASOS[lang];
  const prueba = PRUEBA_OFERTA[lang];
  // Portada (banda blanca): cada paso es un cartel eléctrico con texto blanco; en /seguridad (dentro del héroe
  // eléctrico) un panel blanco con texto negro.
  const cartel = encabezado;
  const tinta = cartel ? 'text-white' : 'text-obsidian';
  const tintaFuera = encabezado ? 'text-obsidian' : 'text-white';
  const campo = lang === 'en' ? HERO_SEG_EN : HERO_SEG;
  // En /seguridad los pasos van DENTRO del héroe eléctrico: un <div> (no <section>), para que no les toque la regla
  // `.banda section > div` de globals.css, que pinta como panel de resultado (botón eléctrico sobre eléctrico).
  const Raiz = encabezado ? 'section' : 'div';
  return (
    <Raiz
      data-seccion="pasos"
      role={encabezado ? undefined : 'region'}
      id="pasos"
      aria-labelledby={encabezado ? 'pasos-h' : undefined}
      aria-label={encabezado ? undefined : lang === 'en' ? 'Four steps' : 'Cuatro pasos'}
      className={`scroll-mt-24 ${encabezado ? 'py-[calc(var(--section-gap)/2)]' : ''}`}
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
        <ol className={`grid gap-5 md:grid-cols-2 xl:grid-cols-4 ${encabezado ? 'mt-10' : ''}`}>
          {pasos.map((p) => (
            <li key={p.rotulo} className={`${cartel ? 'banda' : 'tarjeta-blanca'} flex flex-col p-6 sm:p-7`}>
              <p className={`paso-num ${cartel ? 'text-white' : 'text-electrico'}`}>{p.rotulo}</p>
              <h3 className={`titular-cartel mt-4 text-balance text-[length:clamp(34px,2.9vw,44px)] ${tinta}`}>{p.titular}</h3>
              <p className={`mt-4 text-pretty text-[18px] leading-[1.5] ${tinta}`}>{p.frase}</p>
              {p.boton ? (
                <div className="mt-auto pt-6">
                  <a href={p.boton.href} className="btn-fill" data-cta="agenda-pasos">
                    {p.boton.label}
                  </a>
                </div>
              ) : p.liga ? (
                <p className="mt-auto pt-6 text-[18px]">
                  <Link href={p.liga.href} className={`liga ${cartel ? '' : '!text-electrico'}`}>
                    {p.liga.label} →
                  </Link>
                </p>
              ) : null}
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          {encabezado ? (
            <a href={agenda(lang === 'en' ? 'pasos-en' : 'pasos')} className="btn-fill shrink-0 self-start sm:self-auto" data-cta="agenda-pasos">
              {OFERTA[lang].boton}
            </a>
          ) : null}
          <p className={`max-w-[60ch] text-pretty text-[18px] leading-[1.5] ${tintaFuera}`}>{nota}</p>
        </div>
        <div className={`mt-[clamp(32px,4vw,56px)] grid gap-x-12 gap-y-10 lg:grid-cols-2 lg:items-start`}>
          <figure className={`m-0 border-t pt-6 ${encabezado ? 'border-noche' : 'border-white'}`}>
            <p className={`sello ${encabezado ? '' : 'rotulo-blanco'}`}>{prueba.rotulo}</p>
            <p className={`mt-3 max-w-[34ch] text-balance text-[length:clamp(24px,2.2vw,30px)] font-semibold leading-[1.25] ${tintaFuera}`}>{prueba.frase}</p>
            <figcaption className="mt-3 text-base">
              <a href={PRUEBA_OFERTA.href} className={`liga ${encabezado ? "" : "!text-white"}`} rel="noopener">
                {prueba.fuente} ↗
              </a>
            </figcaption>
            <p className={`mt-6 max-w-[48ch] text-pretty text-base leading-[1.5] ${tintaFuera}`}>{prueba.credencial}</p>
          </figure>
          {verificador ? (
            <div className={`min-w-0 border-t pt-6 ${encabezado ? 'border-noche' : 'border-white'}`}>
              <p className={`text-sub font-semibold ${tintaFuera}`}>
                {lang === 'en' ? 'Rather see it yourself now? Check your domain\u00a0free.' : '¿Prefieres verlo tú ahora? Revisa tu dominio\u00a0gratis.'}
              </p>
              <div className="mt-4 max-w-[600px]">
                <DiagnosticoSaaS
                  lang={lang}
                  id={verificador}
                  showScopeLink={false}
                  campo
                  frase={campo.frase}
                  boton={campo.boton}
                  pie={lang === 'es' ? HERO_SEG.pie : undefined}
                />
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </Raiz>
  );
}
