// Dibuja los fondos de vidrio (`src/lib/composiciones.ts`) sin levantar el sitio.
//   node scripts/fondos.mjs hoja <carpeta> [segundo]   un PNG por composición, en compu y celular; la 0 es la portada
//   node scripts/fondos.mjs fijas [2,9,lista]          las imágenes de respaldo de public/portada/fondos (sin WebGL o sin JavaScript); todas o esas
//   node scripts/fondos.mjs claras [2,9]               las mismas sobre blanco (`claro-N`) y, con la 0, la de la portada (`base/claro-vidrio-*`); la de la lista siempre es blanca
// Necesita esbuild (edge/node_modules) y playwright-core, que no es del proyecto: PLAYWRIGHT=<carpeta con node_modules>.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const aqui = path.resolve(import.meta.dirname, '..'), [, , modo, carpeta, segundo = '14'] = process.argv;
const esbuild = createRequire(path.join(aqui, 'edge/x.js'))('esbuild'), { chromium } = createRequire(path.join(process.env.PLAYWRIGHT || aqui, 'x.js'))('playwright-core');
const { outputFiles } = await esbuild.build({
  stdin: { contents: "export * from '@/components/site/vidrioLiquido'; export * from '@/lib/composiciones';", resolveDir: aqui }, bundle: true, write: false, format: 'iife', globalName: 'V', alias: { '@': path.join(aqui, 'src') },
});
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
await p.setContent('<canvas style="position:fixed;inset:0;width:100vw;height:100vh"></canvas>');
await p.addScriptTag({ content: outputFiles[0].text });
const total = await p.evaluate(() => V.COMPOSICIONES.length), claras = modo === 'claras', fijas = claras || modo === 'fijas', solo = fijas && carpeta?.split(','), a = fijas ? path.join(aqui, 'public/portada/fondos') : carpeta;
fs.mkdirSync(a, { recursive: true });
for (const [n, w, h] of [['ancho', 1440, 900], ['alto', 390, 844]]) {
  for (let i = fijas && !claras ? 1 : 0; i <= total; i++) {
    if (solo && !solo.includes(String(i))) continue;
    // Las de inclinación fija se dibujan con la proporción del encabezado: la imagen se estira a su caja y se acostarían.
    const recta = i && (await p.evaluate((i) => !!V.COMPOSICIONES[i - 1].inclina, i));
    await p.setViewportSize({ width: w, height: recta ? Math.round(h * 0.62) : h });
    const url = await p.evaluate(([i, t, fijas, claras]) => {
      const viejo = document.querySelector('canvas'), l = viejo.cloneNode(); viejo.replaceWith(l);
      // En la imagen fija nadie sabe dónde cae el texto: el tope de brillo va en toda ella; sobre blanco, en la
      // mitad donde se lee, o las líneas no se verían en ningún lado.
      const v = V.montarVidrio(l, i ? V.COMPOSICIONES[i - 1] : V.PORTADA, claras); v.medir(1, innerHeight, fijas ? [[0, 0, innerWidth * (claras && innerWidth > innerHeight ? 0.55 : 1), innerHeight]] : []); v.pintar(t);
      return l.toDataURL(fijas ? 'image/webp' : 'image/png', 0.6);
    }, [i, Number(segundo), fijas, claras]);
    fs.writeFileSync(`${a}/${claras && !i ? '../base/claro-vidrio' : (claras ? 'claro-' : '') + i}-${n}.${fijas ? 'webp' : 'png'}`, Buffer.from(url.split(',')[1], 'base64'));
  }
}
// La de la lista del blog, tan larga como la página más larga: se ancla arriba y se recorta abajo, no se estira.
if (!claras && (!solo || solo.includes('lista'))) for (const [n, w, h, vista] of [['ancho', 1440, 3700, 900], ['alto', 390, 5200, 844]]) {
  const url = await p.evaluate(([w, h, vista, t, fijas]) => {
    const l = document.createElement('canvas'), v = V.montarVidrio(l, V.LISTA, true);
    v.medir(1, vista, [[0, 0, w < 700 ? w : 600, w < 700 ? 420 : 480]], { w, h, desde: 0, escala: 1 }); v.pintar(t);
    return l.toDataURL(fijas ? 'image/webp' : 'image/png', 0.5);
  }, [w, h, vista, Number(segundo), fijas]);
  fs.writeFileSync(`${a}/lista-${n}.${fijas ? 'webp' : 'png'}`, Buffer.from(url.split(',')[1], 'base64'));
}
await b.close();
