import { ImageResponse } from 'next/og';
import { ALT_IMAGEN, HERO_EYEBROW, HERO_FRASES, HERO_GIROS_INTRO, HERO_PLANES, versionImagen } from '@/lib/portada';

/**
 * Tarjeta Open Graph del sistema «Contraste» (DESIGN_SYSTEM.md): la imagen entera es una banda azul #1414E6 (el
 * `--banda` del sitio, 2-dic-2026), como la pieza de referencia. Titular blanco en 600 con tracking cerrado, ceja en
 * MAYÚSCULAS con tracking abierto en blanco, el glyph en blanco y líneas blancas de 1 px. Sin tarjeta, sin gris.
 * 1200×630. (La imagen se dibuja con la letra por defecto de ImageResponse; si esa letra no trae el 600, Satori usa el
 * peso más cercano que tenga.) Si cambia el color de las bandas en globals.css, cambia `BANDA` aquí y `DIBUJO_IMAGEN`
 * en portada.ts.
 */
export const OG_SIZE = { width: 1200, height: 630 };

const GLYPH = 'M4.876 26.063A15 15 0 1 1 5.937 27.124L10.966 22.095A7.905 7.905 0 1 0 9.905 21.034Z';

const BANDA = '#1414E6';
const BLANCO = '#FFFFFF';

function Marca() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <svg width="40" height="40" viewBox="0 0 32 32" fill={BLANCO}>
        <path d={GLYPH} />
      </svg>
      <span style={{ fontSize: 32, fontWeight: 500, color: BLANCO, letterSpacing: '-1px' }}>omona</span>
    </div>
  );
}

/** Rótulo corto: mayúsculas con tracking abierto (0.1em), como los sellos del sitio, en blanco. */
function Sello({ children }: { children: string }) {
  return (
    <span style={{ fontSize: 20, fontWeight: 500, color: BLANCO, letterSpacing: '2px', textTransform: 'uppercase' }}>{children}</span>
  );
}

export function ogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  const size = title.length > 70 ? 54 : title.length > 44 ? 64 : 74;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: BANDA,
          padding: '72px 88px 60px',
          fontFamily: 'sans-serif',
        }}
      >
        <Marca />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Sello>{eyebrow}</Sello>
          <span style={{ fontSize: size, fontWeight: 600, lineHeight: 1.04, color: BLANCO, letterSpacing: `${-size * 0.05}px`, maxWidth: 1000 }}>
            {title}
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: `1px solid ${BLANCO}`,
            paddingTop: 18,
            fontSize: 22,
            color: BLANCO,
          }}
        >
          <span>{footer ?? 'omona.tech'}</span>
          <span style={{ display: 'flex', alignItems: 'center' }}>omona.tech →</span>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

/**
 * Imagen que sale al compartir omona.tech (y cualquier página sin imagen propia).
 * No lleva texto propio: dibuja el héroe de la portada con `lib/portada.ts`
 * (el h1, `HERO_GIROS_INTRO` y `HERO_PLANES`), así que cambia sola cuando cambia la portada. En WhatsApp se ve chica
 * (~330 px de ancho, 0.275 ×): el h1 va a 64 px (~18 px reducido) y los dos renglones de abajo a 36 px (~10 px).
 */
export function ogPortada() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: BANDA,
          padding: '56px 88px 52px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Marca />
          <span style={{ fontSize: 22, color: BLANCO }}>omona.tech</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Sello>{HERO_EYEBROW}</Sello>
          {/* El h1, una frase por renglón. La más larga, «Implementamos inteligencia artificial», mide ~15.2 em en 600
              con este tracking; sin tarjeta quedan 1024 px de ancho (1200 − 2×88): 64 px (~975 px) cabe. */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {HERO_FRASES.map((f) => (
              <span key={f} style={{ fontSize: 64, fontWeight: 600, lineHeight: 1.04, color: BLANCO, letterSpacing: '-3.2px', whiteSpace: 'nowrap' }}>
                {f}
              </span>
            ))}
          </div>
        </div>
        {/* Bajo el h1, como en la portada: «En cualquier industria.» y la oferta (`HERO_PLANES`), sobre una línea blanca. */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4, borderTop: `1px solid ${BLANCO}`, paddingTop: 18, fontSize: 36, lineHeight: 1.2, letterSpacing: '-0.8px', color: BLANCO }}>
          <span style={{ fontWeight: 600 }}>{HERO_GIROS_INTRO}</span>
          <span>{HERO_PLANES}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

/**
 * `generateImageMetadata` de toda página que comparte la tarjeta de la portada.
 * La versión va en la URL (`…/opengraph-image/<versión>`): cambia con el texto
 * de la portada, con el sistema visual y con cada despliegue, para que WhatsApp,
 * LinkedIn y X no se queden con la imagen vieja.
 */
export function metadatosImagen() {
  return [{ id: versionImagen(), alt: ALT_IMAGEN, size: OG_SIZE, contentType: 'image/png' }];
}
