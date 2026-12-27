// Dibuja los fondos de vidrio (`src/lib/composiciones.ts`) sin levantar el sitio.
//   node scripts/fondos.mjs hoja <carpeta> [segundo]   un PNG por composición, en compu y celular; la 0 es la portada
//   node scripts/fondos.mjs fijas                      las imágenes de respaldo de public/portada/fondos (sin WebGL o sin JavaScript)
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
const total = await p.evaluate(() => V.COMPOSICIONES.length), fijas = modo === 'fijas', a = fijas ? path.join(aqui, 'public/portada/fondos') : carpeta;
fs.mkdirSync(a, { recursive: true });
for (const [n, w, h] of [['ancho', 1440, 900], ['alto', 390, 844]]) {
  await p.setViewportSize({ width: w, height: h });
  for (let i = fijas ? 1 : 0; i <= total; i++) {
    const url = await p.evaluate(([i, t, fijas]) => {
      const viejo = document.querySelector('canvas'), l = viejo.cloneNode(); viejo.replaceWith(l);
      // En la imagen fija nadie sabe dónde cae el texto: el tope de brillo va en toda ella.
      const v = V.montarVidrio(l, i ? V.COMPOSICIONES[i - 1] : V.PORTADA); v.medir(1, innerHeight, fijas ? [[0, 0, innerWidth, innerHeight]] : []); v.pintar(t);
      return l.toDataURL(fijas ? 'image/webp' : 'image/png', 0.6);
    }, [i, Number(segundo), fijas]);
    fs.writeFileSync(`${a}/${i}-${n}.${fijas ? 'webp' : 'png'}`, Buffer.from(url.split(',')[1], 'base64'));
  }
}
await b.close();
