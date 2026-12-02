import { ImageResponse } from 'next/og';
import { ALT_IMAGEN, GIROS_IMAGEN, HERO_EYEBROW, HERO_FRASES, HERO_GIROS_INTRO, PRODUCTOS, versionImagen } from '@/lib/portada';

/**
 * Tarjeta Open Graph del sistema «Papel» (DESIGN_SYSTEM.md): papel #fafafa,
 * una tarjeta blanca con anillo fino de 1 px y radio 6, titular en tinta
 * #171717 con peso ligero y tracking cerrado, rótulos en MAYÚSCULAS con
 * tracking abierto en #666, línea #ebebeb y el glyph en tinta. Cero azul.
 * 1200×630. (La imagen se dibuja con la letra por defecto de ImageResponse.)
 */
export const OG_SIZE = { width: 1200, height: 630 };

const GLYPH = 'M4.876 26.063A15 15 0 1 1 5.937 27.124L10.966 22.095A7.905 7.905 0 1 0 9.905 21.034Z';

const PAPEL = '#fafafa';
const TINTA = '#171717';
const GRAFITO = '#666666';
const LINEA = '#ebebeb';

function Marca() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <svg width="40" height="40" viewBox="0 0 32 32" fill={TINTA}>
        <path d={GLYPH} />
      </svg>
      <span style={{ fontSize: 32, fontWeight: 500, color: TINTA, letterSpacing: '-1px' }}>omona</span>
    </div>
  );
}

/** Rótulo corto: mayúsculas con tracking abierto, como los sellos del sitio. */
function Sello({ children, color = GRAFITO }: { children: string; color?: string }) {
  return (
    <span style={{ fontSize: 20, fontWeight: 400, color, letterSpacing: '1.4px', textTransform: 'uppercase' }}>{children}</span>
  );
}

export function ogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  const size = title.length > 70 ? 54 : title.length > 44 ? 64 : 74;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: PAPEL, padding: 40, fontFamily: 'sans-serif' }}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: '#FFFFFF',
            borderRadius: 6,
            border: `1px solid ${LINEA}`,
            padding: '44px 52px',
          }}
        >
          <Marca />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <Sello>{eyebrow}</Sello>
            <span style={{ fontSize: size, fontWeight: 400, lineHeight: 1.04, color: TINTA, letterSpacing: `${-size * 0.05}px`, maxWidth: 1000 }}>
              {title}
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderTop: `1px solid ${LINEA}`,
              paddingTop: 18,
              fontSize: 22,
              color: GRAFITO,
            }}
          >
            <span>{footer ?? 'omona.tech'}</span>
            <span style={{ display: 'flex', alignItems: 'center', color: TINTA }}>omona.tech →</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

/**
 * Imagen que sale al compartir omona.tech (y cualquier página sin imagen propia).
 * No lleva texto propio: dibuja el héroe de la portada con `lib/portada.ts`
 * (el h1, `HERO_GIROS_INTRO` con los primeros giros y los tres productos), así que cambia sola cuando
 * cambia la portada. En WhatsApp se ve chica: manda el título; los productos
 * van abajo, en una sola fila.
 */
export function ogPortada() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: PAPEL, padding: 36, fontFamily: 'sans-serif' }}>
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            background: '#FFFFFF',
            borderRadius: 6,
            border: `1px solid ${LINEA}`,
            padding: '38px 52px 36px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Marca />
            <span style={{ fontSize: 22, color: TINTA }}>omona.tech</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Sello>{HERO_EYEBROW}</Sello>
            {/* El h1, una frase por renglón. «Implementa inteligencia artificial» mide ~13.8 em con este tracking y la
                tarjeta deja 1022 px de ancho (1200 − 2×36 − 2×52 − 2 de anillo): cabría hasta ~74 px; 70 px (~965 px)
                deja margen para el error del cálculo. */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {HERO_FRASES.map((f) => (
                <span key={f} style={{ fontSize: 70, fontWeight: 400, lineHeight: 1.04, color: TINTA, letterSpacing: '-3.5px', whiteSpace: 'nowrap' }}>
                  {f}
                </span>
              ))}
            </div>
            {/* Bajo el h1, como en la portada: `HERO_GIROS_INTRO` y los giros que caben en dos renglones (`GIROS_IMAGEN`),
                cada nombre entero (sin partirlo) y separados por « · ». */}
            <div style={{ display: 'flex', flexWrap: 'wrap', fontSize: 30, lineHeight: 1.3, letterSpacing: '-0.5px', maxWidth: 1022 }}>
              <span style={{ color: GRAFITO, whiteSpace: 'nowrap', marginRight: 9 }}>{HERO_GIROS_INTRO}</span>
              {GIROS_IMAGEN.map((g, i) => (
                <span key={g.label} style={{ color: TINTA, whiteSpace: 'nowrap', marginRight: 9 }}>
                  {i < GIROS_IMAGEN.length - 1 ? `${g.label} ·` : g.label}
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: `1px solid ${LINEA}`, paddingTop: 18 }}>
            {PRODUCTOS.map((p, i) => (
              <div key={p.id} style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: i ? 26 : 0, borderLeft: i ? `1px solid ${LINEA}` : 'none' }}>
                <span style={{ fontSize: 18, color: GRAFITO, letterSpacing: '1.2px' }}>{`0${i + 1}`}</span>
                <span style={{ fontSize: 25, color: TINTA, letterSpacing: '-0.6px', whiteSpace: 'nowrap' }}>{p.nombre}</span>
              </div>
            ))}
          </div>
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
