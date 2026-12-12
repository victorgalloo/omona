import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { ALT_IMAGEN, HERO_SEG, versionImagen } from '@/lib/portada';

/**
 * Tarjetas Open Graph del sistema «Trama» (DESIGN_SYSTEM.md, 12-dic-2026; corrida 6: blanco, negro y azul puros):
 * blanco #FFFFFF con marco eléctrico, negro #000000 para el titular, rótulo «// …» en eléctrico #1414E6, el glyph y «omona» en eléctrico. Sin
 * degradados ni sombras. 1200×630. (Se dibujan con la letra por defecto de ImageResponse: Satori no lee woff2, así que
 * la condensada del sitio no entra; el titular va en negritas.) Si cambia la paleta en globals.css, cambia aquí y
 * `DIBUJO_IMAGEN` en portada.ts.
 */
export const OG_SIZE = { width: 1200, height: 630 };

const GLYPH = 'M4.876 26.063A15 15 0 1 1 5.937 27.124L10.966 22.095A7.905 7.905 0 1 0 9.905 21.034Z';

const PAPEL = '#FFFFFF';
const ELECTRICO = '#1414E6';
const TINTA = '#000000';
const META = '#000000';

function Marca({ tam = 40 }: { tam?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <svg width={tam} height={tam} viewBox="0 0 32 32" fill={ELECTRICO}>
        <path d={GLYPH} />
      </svg>
      <span style={{ fontSize: tam * 0.8, fontWeight: 500, color: ELECTRICO, letterSpacing: '-1px' }}>omona</span>
    </div>
  );
}

/** Rótulo corto: «// » y MAYÚSCULAS con tracking abierto (0.1em), como los sellos del sitio, en eléctrico. */
function Sello({ children, tam = 22 }: { children: string; tam?: number }) {
  return (
    <span style={{ fontSize: tam, fontWeight: 600, color: ELECTRICO, letterSpacing: `${tam * 0.1}px`, textTransform: 'uppercase' }}>
      {`// ${children}`}
    </span>
  );
}

/** El marco eléctrico del sitio, dibujado como borde de la tarjeta. */
const MARCO = { border: `8px solid ${ELECTRICO}` } as const;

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
          background: PAPEL,
          padding: '64px 80px 52px',
          fontFamily: 'sans-serif',
          ...MARCO,
        }}
      >
        <Marca />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <Sello>{eyebrow}</Sello>
          <span style={{ fontSize: size, fontWeight: 700, lineHeight: 1.04, color: TINTA, letterSpacing: `${-size * 0.03}px`, maxWidth: 1000 }}>
            {title}
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: `2px dashed ${ELECTRICO}`,
            paddingTop: 18,
            fontSize: 22,
            color: META,
          }}
        >
          <span>{footer ?? 'omona.tech'}</span>
          <span style={{ display: 'flex', alignItems: 'center', color: ELECTRICO }}>omona.tech →</span>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

/** El candado en puntos blancos sobre eléctrico (`public/marca/candado-banda.png`, 1330 × 900, el del héroe), como data
 * URL; `null` si no está. */
function candado(): string | null {
  try {
    const png = readFileSync(join(process.cwd(), 'public', 'marca', 'candado-banda.png'));
    return `data:image/png;base64,${png.toString('base64')}`;
  } catch {
    return null;
  }
}

/**
 * Imagen que sale al compartir omona.tech (y cualquier página sin imagen propia). No lleva texto propio: dibuja el
 * héroe de la portada con `lib/portada.ts` (`HERO_SEG`), así que cambia sola cuando cambia la portada. Papel con marco
 * eléctrico; arriba «// SEGURIDAD»; el h1 en tinta lo más grande que cabe a la izquierda (en WhatsApp se ve a ~330 px
 * de ancho, 0.275 ×: 92 px de letra quedan en ~25 px); el candado en trama a la derecha, en su panel lavanda con
 * contorno eléctrico; abajo el glyph y «omona».
 */
export function ogPortada() {
  // Corrida 6: el cartel del héroe tal cual, a sangre en eléctrico: rótulo, titular y marca en blanco (9.2:1) y el
  // candado en puntos blancos sobre el mismo azul.
  const arte = candado();
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: ELECTRICO,
          padding: '48px 56px 44px 64px',
          fontFamily: 'sans-serif',
        }}
      >
        <span style={{ fontSize: 26, fontWeight: 600, color: '#FFFFFF', letterSpacing: '2.6px', textTransform: 'uppercase' }}>
          {`// ${HERO_SEG.rotulo}`}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 36 }}>
          {/* «Ciberseguridad» es la palabra más larga (~7.9 em en negritas): a 92 px mide ~560 px y cabe en 580. */}
          <div style={{ display: 'flex', flexDirection: 'column', width: 580 }}>
            <span style={{ fontSize: 92, fontWeight: 700, lineHeight: 1, color: '#FFFFFF', letterSpacing: '-2.8px' }}>{HERO_SEG.titular}</span>
          </div>
          {arte ? (
            <div style={{ display: 'flex' }}>
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img src={arte} width={470} height={318} style={{ display: 'block' }} />
            </div>
          ) : null}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <svg width={44} height={44} viewBox="0 0 32 32" fill="#FFFFFF">
            <path d={GLYPH} />
          </svg>
          <span style={{ fontSize: 35, fontWeight: 500, color: '#FFFFFF', letterSpacing: '-1px' }}>omona</span>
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
