import { ImageResponse } from 'next/og';
import { ALT_IMAGEN, HERO_EYEBROW, HERO_FRASES, PRODUCTOS, versionImagen } from '@/lib/portada';

/**
 * Tarjeta Open Graph del sistema «Contraste fuerte» (DESIGN_SYSTEM.md): fondo
 * blanco, tinta #111111 en peso 600, rótulos en #6e6e73 sin mono ni
 * mayúsculas, glyph negro y un solo detalle en azul #0053FD. 1200×630.
 */
export const OG_SIZE = { width: 1200, height: 630 };

const GLYPH = 'M4.876 26.063A15 15 0 1 1 5.937 27.124L10.966 22.095A7.905 7.905 0 1 0 9.905 21.034Z';

const TINTA = '#111111';
const GRAFITO = '#6e6e73';
const LINEA = '#d2d2d7';
const AZUL = '#0053FD';

function Marca() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <svg width="44" height="44" viewBox="0 0 32 32" fill="#000000">
        <path d={GLYPH} />
      </svg>
      <span style={{ fontSize: 34, fontWeight: 600, color: TINTA, letterSpacing: '-1px' }}>omona</span>
    </div>
  );
}

export function ogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  const size = title.length > 70 ? 54 : title.length > 44 ? 64 : 76;
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#FFFFFF',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <Marca />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span style={{ fontSize: 26, fontWeight: 600, color: GRAFITO, letterSpacing: '-0.3px' }}>{eyebrow}</span>
          <span style={{ fontSize: size, fontWeight: 600, lineHeight: 1.05, color: TINTA, letterSpacing: `${-size * 0.03}px`, maxWidth: 1000 }}>
            {title}
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: `2px solid ${TINTA}`,
            paddingTop: 20,
            fontSize: 24,
            fontWeight: 600,
            color: GRAFITO,
          }}
        >
          <span>{footer ?? 'omona.tech'}</span>
          <span style={{ display: 'flex', alignItems: 'center', color: AZUL }}>omona.tech →</span>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

/**
 * Imagen que sale al compartir omona.tech (y cualquier página sin imagen propia).
 * No lleva texto propio: dibuja el héroe de la portada con `lib/portada.ts`
 * (las tres frases del h1 y los tres productos), así que cambia sola cuando
 * cambia la portada. En WhatsApp se ve chica: manda el título; los productos
 * van abajo, en una sola fila.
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
          background: '#FFFFFF',
          padding: '50px 72px 46px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Marca />
          <span style={{ fontSize: 24, fontWeight: 600, color: AZUL }}>omona.tech</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontSize: 26, fontWeight: 600, color: GRAFITO, letterSpacing: '-0.3px' }}>{HERO_EYEBROW}</span>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {HERO_FRASES.map((f) => (
              <span key={f} style={{ fontSize: 74, fontWeight: 600, lineHeight: 1.06, color: TINTA, letterSpacing: '-2.2px' }}>
                {f}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: `2px solid ${TINTA}`, paddingTop: 20 }}>
          {PRODUCTOS.map((p, i) => (
            <div key={p.id} style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: i ? 28 : 0, borderLeft: i ? `1px solid ${LINEA}` : 'none' }}>
              <span style={{ fontSize: 20, fontWeight: 600, color: GRAFITO }}>{`0${i + 1}`}</span>
              <span style={{ fontSize: 26, fontWeight: 600, color: TINTA, letterSpacing: '-0.5px', whiteSpace: 'nowrap' }}>{p.nombre}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

/**
 * `generateImageMetadata` de toda página que comparte la tarjeta de la portada.
 * La versión va en la URL (`…/opengraph-image/<versión>`): cambia con el texto
 * de la portada y con cada despliegue, para que WhatsApp, LinkedIn y X no se
 * queden con la imagen vieja.
 */
export function metadatosImagen() {
  return [{ id: versionImagen(), alt: ALT_IMAGEN, size: OG_SIZE, contentType: 'image/png' }];
}
