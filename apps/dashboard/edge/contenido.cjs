// Los archivos que de verdad llegan a una página pública, siguiendo sus `import` desde `src/app`. Tailwind lee solo estos al compilar el
// sitio: con las clases del panel y de las portadas viejas, la hoja que toda página espera antes de pintar pesaba 5 KB más (comprimida).
const fs = require('node:fs'), path = require('node:path');
const src = path.join(__dirname, '../src'), PRIVADO = /^app\/(\(|auth\/|onboarding\/|api\/)/;
module.exports = () => {
  const pila = fs.readdirSync(path.join(src, 'app'), { recursive: true }).map((f) => `app/${f}`).filter((f) => /\.tsx?$/.test(f) && !PRIVADO.test(f)).map((f) => path.join(src, f)), vistos = new Set();
  for (let f; (f = pila.pop()); ) {
    if (vistos.has(f)) continue;
    vistos.add(f);
    for (const [, x] of fs.readFileSync(f, 'utf8').matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)) {
      const base = x.startsWith('@/') ? path.join(src, x.slice(2)) : x.startsWith('.') ? path.resolve(path.dirname(f), x) : null;
      const real = base && ['', '.tsx', '.ts', '/index.tsx', '/index.ts'].map((e) => base + e).find((p) => /\.tsx?$/.test(p) && fs.existsSync(p));
      if (real) pila.push(real);
    }
  }
  if (vistos.size < 200) throw Error(`Solo ${vistos.size} archivos públicos: cambió la forma de importar`);
  return [...vistos].filter((f) => /\/src\/(app|components)\//.test(f)).map((f) => f.replace(/[()[\]{}!*?]/g, '\\$&'));
};
