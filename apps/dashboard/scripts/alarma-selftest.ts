/**
 * Autotest de la Alarma de tu tienda (producto p-020). Sin red salvo con --muestra.
 *   ../../node_modules/.bin/tsx --tsconfig tsconfig.json scripts/alarma-selftest.ts            pruebas
 *   ../../node_modules/.bin/tsx --tsconfig tsconfig.json scripts/alarma-selftest.ts --muestra  regenera data/alarma-tienda/muestra.json
 * La muestra es una tienda ficticia (botasdemuestra.mx y sus parecidos no existen en el DNS; comprobado el 8-dic-2026):
 * lo medido se escribe aquí, lo que ve el dueño lo arma armarAlarma(). Las últimas versiones de los complementos se
 * leen de api.wordpress.org al regenerarla. Paridad con la entrega: compara variantes() con
 * ~/.hermes/omona/pmf/entrega/p-020/generar.py --variantes (si existe).
 */
import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { armarAlarma, atrasado, type Medicion } from '../src/lib/alarma/focos';
import { clasificar, partes, variantes } from '../src/lib/alarma/variantes';
import { ipPrivada, limpiarDominio } from '../src/lib/alarma/red';

let fallas = 0;
const ok = (nombre: string, cond: boolean, detalle = '') => {
  if (!cond) fallas++;
  console.log(`${cond ? '  ✓' : '  ✕'} ${nombre}${!cond && detalle ? ` · ${detalle}` : ''}`);
};

const PROHIBIDAS = /fraude|fraud|clon|clone|vulnerab|hacke|te van a|estafa|scam|garantiz|guarante|100 ?% segur/i;

function base(): Medicion {
  return {
    dominio: 'botasdemuestra.mx',
    fecha: '2026-12-08',
    marca: 'Botas de Muestra',
    correo: { mx: true, proveedor: 'Google', spf: 'debil', dmarc: 'none', pct: null, rua: false },
    web: { abre: true, plataforma: 'WooCommerce', letra: 'D', hsts: false, csp: false, certDias: 64, certError: null },
    woo: {
      wp: '6.8.3',
      wpUltima: '7.2',
      wc: '9.8.5',
      wcUltima: '11.3.1',
      complementos: [
        { slug: 'woocommerce-gateway-stripe', version: '9.4.1', ultima: '11.2.0' },
        { slug: 'contact-form-7', version: '6.2.6', ultima: '6.2.6' },
        { slug: 'elementor', version: '3.29.2', ultima: '4.4.3' },
      ],
    },
    parecidos: {
      revisados: 49,
      dedoConCorreo: ['b0tasdemuestra.mx', 'botasdernuestra.mx'],
      dedoSinCorreo: ['botasdemuesra.mx'],
      terminacionConCorreo: ['botasdemuestra.com'],
      terminacionSinCorreo: ['botasdemuestra.shop'],
      propios: 1,
      estacionados: 2,
    },
  };
}

function pruebas() {
  console.log('variantes y clasificación');
  ok('partes com.mx', partes('mitienda.com.mx').join('|') === 'mitienda|com.mx');
  ok('partes mx', partes('mitienda.mx').join('|') === 'mitienda|mx');
  const vs = variantes('botasdemuestra.mx');
  ok('incluye .com.mx y .shop como terminación', vs.some((v) => v.dominio === 'botasdemuestra.com.mx' && v.tipo === 'terminacion') && vs.some((v) => v.dominio === 'botasdemuestra.shop'));
  ok('incluye m → rn', vs.some((v) => v.dominio === 'botasdernuestra.mx' && v.tipo === 'dedo'));
  ok('no se incluye a sí mismo', !vs.some((v) => v.dominio === 'botasdemuestra.mx'));
  ok('49 variantes para botasdemuestra.mx', vs.length === 49, String(vs.length));
  ok('mismos NS = propio', clasificar(['a.ns.com.', 'b.ns.com.'], ['b.ns.com', 'a.ns.com'], ['10 mx.x.com.']) === 'propia_probable');
  ok('estacionado', clasificar(['a.ns.com'], ['ns1.sedoparking.com'], []) === 'estacionada');
  ok('protección de marca', clasificar(['a.ns.com'], ['ns1.markmonitor.com'], ['10 mx.x.com.']) === 'proteccion_marca');
  ok('MX nulo no es correo', clasificar(['a.ns.com'], ['ns1.otro.com'], ['0 .']) === 'ajena');
  ok('ajena con correo', clasificar(['a.ns.com'], ['ns1.otro.com'], ['10 mx.otro.com.']) === 'ajena_con_correo');

  console.log('entrada y red');
  ok('limpia https://www.Tienda.MX/x', limpiarDominio('https://www.Tienda.MX/x?y') === 'tienda.mx');
  ok('rechaza IP', limpiarDominio('127.0.0.1') === null);
  ok('rechaza localhost', limpiarDominio('algo.localhost') === null);
  ok('rechaza .gob.mx', limpiarDominio('sat.gob.mx') === null);
  ok('IP privada 10.x', ipPrivada('10.2.3.4') && ipPrivada('169.254.169.254') && ipPrivada('192.168.1.1') && ipPrivada('100.64.0.1'));
  ok('IP pública', !ipPrivada('104.18.2.3'));

  console.log('versiones');
  ok('9.8.5 < 11.3.1 atrasado', atrasado('9.8.5', '11.3.1'));
  ok('6.2.6 = 6.2.6 al día', !atrasado('6.2.6', '6.2.6'));
  ok('solo el parche no cuenta (11.3.0 vs 11.3.1)', !atrasado('11.3.0', '11.3.1'));
  ok('sin dato no cuenta', !atrasado('1.0', null));

  console.log('focos');
  for (const lang of ['es', 'en'] as const) {
    const a = armarAlarma(base(), lang);
    ok(`${lang}: 5 focos`, a.focos.length === 5, a.focos.map((f) => f.id).join(','));
    ok(`${lang}: correo rojo`, a.focos[0].nivel === 'rojo');
    ok(`${lang}: parecidos rojo con 2`, a.focos[1].nivel === 'rojo' && a.focos[1].lista.length === 3);
    ok(`${lang}: complementos 4 atrasados`, a.focos[2].lista.length === 4, a.focos[2].lista.join(' / '));
    ok(`${lang}: anuncios con liga a la Biblioteca`, a.focos[4].liga?.url.startsWith('https://www.facebook.com/ads/library/') ?? false);
    const todo = JSON.stringify(a.focos.map((f) => [f.titulo, f.detalle, f.cuesta, f.siguiente, f.lista, f.fuente?.texto, f.liga?.texto]));
    ok(`${lang}: sin palabras de susto ni promesas`, !PROHIBIDAS.test(todo), (todo.match(PROHIBIDAS) || [''])[0]);
  }
  const m = base();
  m.correo = { ...m.correo, dmarc: 'reject', pct: 100, spf: 'valido' };
  m.parecidos = { ...m.parecidos, dedoConCorreo: [], terminacionConCorreo: [] };
  m.web = { ...m.web, plataforma: 'Shopify', letra: 'B', hsts: true };
  m.woo = null;
  const b = armarAlarma(m, 'es');
  ok('tienda cuidada: 0 rojos, sin foco de complementos', b.rojos === 0 && !b.focos.some((f) => f.id === 'complementos'), JSON.stringify(b.focos.map((f) => [f.id, f.nivel])));
  m.correo.dmarc = 'quarantine';
  ok('cuarentena = amarillo', armarAlarma(m, 'es').focos[0].nivel === 'amarillo');

  const gen = join(homedir(), '.hermes/omona/pmf/entrega/p-020/generar.py');
  if (existsSync(gen)) {
    console.log('paridad con generar.py');
    for (const d of ['botasdemuestra.mx', 'mitienda.com.mx', 'calzadoluna.shop', 'rinconmodas.com']) {
      const py = JSON.parse(execFileSync('python3', [gen, '--variantes', d], { encoding: 'utf8' })) as { dominio: string; tipo: string }[];
      const ts = variantes(d);
      ok(`variantes ${d} (${ts.length})`, JSON.stringify(py) === JSON.stringify(ts));
    }
  }
}

async function muestra() {
  const m = base();
  const ult = async (s: string) => {
    const r = await fetch(`https://api.wordpress.org/plugins/info/1.0/${s}.json`);
    return ((await r.json()) as { version?: string }).version ?? null;
  };
  const core = (await (await fetch('https://api.wordpress.org/core/version-check/1.7/')).json()) as { offers: { version: string }[] };
  m.woo!.wpUltima = core.offers[0].version;
  m.woo!.wcUltima = await ult('woocommerce');
  for (const c of m.woo!.complementos) c.ultima = await ult(c.slug);
  const out = { _nota: 'Salida de scripts/alarma-selftest.ts --muestra (tienda ficticia). No se edita a mano.', medicion: m, es: armarAlarma(m, 'es'), en: armarAlarma(m, 'en') };
  writeFileSync(join(__dirname, '../data/alarma-tienda/muestra.json'), JSON.stringify(out, null, 1) + '\n');
  console.log('muestra.json:', out.es.rojos, 'rojos,', out.es.amarillos, 'amarillos');
}

if (process.argv.includes('--muestra')) void muestra();
else {
  pruebas();
  console.log(fallas ? `FALLAN ${fallas}` : 'PASA');
  process.exit(fallas ? 1 : 0);
}
