import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { ALT_IMAGEN, HERO_SEG, versionImagen } from '@/lib/portada';

/**
 * Tarjetas Open Graph de la base negra (DESIGN_SYSTEM.md): el vidrio de la entrada a sangre, texto estrella en D-DIN
 * directo encima, a la izquierda. 1200×630. Satori no lee woff2 ni webp: usa el woff original de D-DIN y un JPG del
 * mismo vidrio. Si cambia el dibujo, cambia `DIBUJO_IMAGEN` en portada.ts.
 */
export const OG_SIZE = { width: 1200, height: 630 };

const GLYPH = 'M4.876 26.063A15 15 0 1 1 5.937 27.124L10.966 22.095A7.905 7.905 0 1 0 9.905 21.034Z';
const ESTRELLA = '#f0f0fa';
const archivo = (...ruta: string[]) => readFileSync(join(process.cwd(), ...ruta));

function tarjeta(rotulo: string, titular: string, tam: number, pie?: string) {
  const fuente = (peso: 400 | 700, nombre: string) => ({ name: 'D-DIN', weight: peso, style: 'normal' as const, data: archivo('src', 'app', 'fonts', nombre) });
  const sello = { fontSize: 24, fontWeight: 700, letterSpacing: 2.4, textTransform: 'uppercase' } as const;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#000', color: ESTRELLA, fontFamily: 'D-DIN' }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/jpeg;base64,${archivo('public', 'portada', 'base', 'og.jpg').toString('base64')}`} width={1200} height={630} style={{ position: 'absolute', top: 0, left: 0 }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', padding: '56px 64px 52px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg width={44} height={44} viewBox="0 0 32 32" fill={ESTRELLA}><path d={GLYPH} /></svg>
            <span style={{ fontSize: 38, fontWeight: 700, letterSpacing: 1.5 }}>omona</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <span style={sello}>{rotulo}</span>
            <span style={{ fontSize: tam, fontWeight: 700, lineHeight: 1.08, letterSpacing: tam * 0.02, textTransform: 'uppercase', maxWidth: 860 }}>{titular}</span>
          </div>
          <span style={{ fontSize: 24, letterSpacing: 0.6 }}>{pie ?? 'omona.tech'}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: [fuente(400, 'D-DIN.woff'), fuente(700, 'D-DIN-Bold.woff')] },
  );
}

export function ogCard({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  return tarjeta(eyebrow, title, title.length > 70 ? 48 : title.length > 44 ? 58 : 70, footer);
}

/**
 * Imagen que sale al compartir omona.tech (y cualquier página sin imagen propia). No lleva texto propio: lo toma de
 * `lib/portada.ts` (`HERO_SEG`).
 */
export function ogPortada() {
  return tarjeta(HERO_SEG.rotulo, HERO_SEG.titular, 92);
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
