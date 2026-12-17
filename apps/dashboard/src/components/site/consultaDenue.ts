// INEGI DENUE, https://omona-denue.victor-3aa.workers.dev/v1/evolucion.json
// SHA256 7e5da3549379b7f8520174592df949fbec6984784b644d20846f21ebe2255661
// Entidad → zona → [SCIAN, estrato, mayo, noviembre]. Grupos disjuntos, piso 20.
import cube from './denue2026.json';
export const questions = [
  '¿Cuántos comercios minoristas tienen hasta 5 empleados en Jalisco?',
  '¿En qué estado aumentó más el número de establecimientos manufactureros de mayo a noviembre de 2026?',
  '¿Hay más establecimientos de construcción con 11 a 30 empleados en Jalisco o en Guanajuato?',
];
const sectors: [RegExp, number[], string][] = [
  [
    /\b(?:comercios? (?:minoristas?|al (?:por )?menor|al menudeo)|minoristas?)\b/,
    [46],
    'Comercio al por menor',
  ],
  [/\b(?:industrias? manufactureras?|manufacturas?|manufacturer[ao]s?)\b/, [31, 32, 33], 'Manufacturas'],
  [/\b(?:construccion|constructoras?)\b/, [23], 'Construcción'],
  [/\bcomercios? (?:mayoristas?|al por mayor)\b/, [43], 'Comercio al por mayor'],
  [/\bmineria\b/, [21], 'Minería'],
];
// Personal ocupado DENUE, no nómina. Nunca repartir un estrato entre dos rangos.
const bands = ['0 a 5', '6 a 10', '11 a 30', '31 a 50', '51 a 100', '101 a 250', '251 y mas'];
const fmt = (n: number) => n.toLocaleString('es-MX');
const clean = (v: string) =>
  v
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?,:.()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
export type Local = { target: number; title: string; detail: string; scope: string; note: string };
export function resolve(value: string, states: string[]): Local | string | undefined {
  if (value.length > 110) return 'Acorta la pregunta a 110 caracteres.';
  let text = clean(value);
  if (!text || /[^a-z0-9 ]/.test(text)) return;
  const places: number[] = [];
  const names: [string, number][] = states.map((n, i) => [clean(n), i]);
  names.push(
    ['cdmx', 9],
    ['edomex', 15],
    ['mexico', 0],
    ['nacional', 0],

    ['nl', 19],
    ['gto', 11],
    ['qro', 22],
  );
  for (const [name, i] of names.sort((a, b) => b[0].length - a[0].length)) {
    const re = new RegExp(`\\b${name}\\b`);
    if (re.test(text)) {
      places.push(i);
      text = text.replace(re, ' lugar ');
    }
  }
  if (new Set(places).size !== places.length) return 'Elige dos estados distintos.';
  const sector = sectors.find(([re]) => re.test(text));
  if (sector) text = text.replace(sector[0], ' ramo ');
  let sizes: number[] = [];
  let label = '';
  text = text.replace(
    /\b(hasta (?:5|cinco|10)|(?:0|cero) a (?:5|cinco)|5 o menos|menos de 6|mas de (?:5|10|30|50|100|250)|(?:de |entre )?\d+ (?:a|y) \d+|251 y mas) (?:empleados?|trabajadores?|personas(?: ocupadas)?|ocupados?)\b/,
    (_, raw: string) => {
      const range = raw
        .replace(/^(de |entre )/, '')
        .replace('cero', '0')
        .replace('cinco', '5')
        .replace(/ y (\d)/, ' a $1');
      const ix = bands.indexOf(range);
      if (ix >= 0) sizes = [ix + 1];
      else if (['hasta 5', '5 o menos', 'menos de 6'].includes(range)) sizes = [1];
      else if (range === 'hasta 10') sizes = [1, 2];
      else if (range.startsWith('mas de '))
        sizes = [1, 2, 3, 4, 5, 6, 7].slice([5, 10, 30, 50, 100, 250].indexOf(Number(range.slice(7))) + 1);
      label = sizes.length === 1 ? bands[sizes[0] - 1].replace('mas', 'más') : range.replace('mas', 'más');
      return ' estrato ';
    },
  );
  if (/\b(?:empleados?|trabajadores?|personas|ocupados?)\b/.test(text))
    return 'Indica un solo rango de personal ocupado, por ejemplo, de 11 a 30 personas.';
  if (/\b(?:mayo|noviembre)\b/.test(text) && /\b2026\b.*\b2026\b/.test(text) && !/mayo.*noviembre/.test(text))
    return;
  if (label && !sizes.length)
    return 'Ese rango no coincide con los estratos del DENUE. Prueba con 0 a 5 o 11 a 30 personas.';
  const change =
    /\b(aumento|aumentaron|crecio|crecieron|gano|cambio|cambiaron|incremento|subio|crecimiento|variacion)\b/.test(
      text,
    );
  const rank = /\b(que estado|cual estado|donde|que entidad)\b/.test(text) && !places.length;
  const may = /\bmayo\b/.test(text),
    nov = /\bnoviembre\b/.test(text);
  if (!sector && !label && !change && !rank && places.length < 2 && !may && !nov) return;
  if (/\b(lugar|ramo|estrato)\b/.test(clean(value))) return;
  if ((may && nov && !change) || (change && (may !== nov || /noviembre.*mayo/.test(text))))
    return 'Para medir el cambio compara mayo con noviembre de 2026.';
  if (/\b(?:compara|comparar|vs|contra)\b/.test(text) && places.length < 2 && !change)
    return 'Indica los dos estados que quieres comparar.';
  if (!rank && !places.length) return 'Indica el estado o escribe México para consultar el país.';
  if (
    places.length > 2 ||
    (places.length === 2 && places.includes(0)) ||
    (change && places.length === 2) ||
    (rank && !/\b(mas|mayor)\b/.test(text))
  )
    return 'Pregunta por una entidad, compara dos estados o pide el mayor aumento.';
  if (!change && places.length === 1 && /\bmas\b/.test(text)) return '¿Con qué otro estado quieres comparar?';
  const rest = text
    .replace(
      /\b(?:en|que|cual|estado|entidad|donde|hay|tiene|tienen|existen|cuantos|cuantas|cuanto|el|la|de|del|al|a|con|entre|o|y|vs|contra|frente|compara|comparar|mas|mayor|numero|total|cantidad|establecimientos?|negocios?|locales|unidades economicas|lugar|ramo|estrato|aumento|aumentaron|crecio|crecieron|gano|cambio|cambiaron|incremento|subio|crecimiento|variacion|mayo|noviembre|2026)\b/g,
      '',
    )
    .trim();
  if (rest || (!sector && !/\b(establecimientos?|negocios?|locales|unidades economicas)\b/.test(text)))
    return;
  const all = cube.map((_, i) => i + 1);
  const ids = rank || places[0] === 0 ? all : places;
  const rows = ids.map((i) => {
    let a = 0,
      b = 0;
    for (const zone of cube[i - 1]) {
      // 00 y 0 son restos, no subtotales. Un código ausente en cualquier zona
      // (incluso TODAS) impide certificar el subconjunto de esa entidad.
      if (!sector && sizes.length && zone.some((r) => !r[0])) return null;
      const codes = sector ? sector[1] : Array.from(new Set(zone.map((r) => r[0])));
      for (const code of codes) {
        const group = zone.filter((r) => r[0] === code);
        if (!group.length || sizes.some((t) => !group.some((r) => r[1] === t))) return null;
        for (const [, t, x, y] of group)
          if (!sizes.length || sizes.includes(t)) {
            a += x;
            b += y;
          }
      }
    }
    return { i, a, b, n: change ? b - a : may ? a : b };
  });
  const ok = rows.filter((r): r is NonNullable<typeof r> => !!r).sort((a, b) => b.n - a.n);
  if ((!rank && ok.length !== ids.length) || !ok.length || (rank && ok.length < 2))
    return 'El DENUE público agrupa parte de ese desglose. No hay una cifra exacta para esa consulta. Prueba sin tamaño o cambia de estado.';
  if (places[0] === 0) {
    const national = ok.reduce((v, r) => ({ i: 0, a: v.a + r.a, b: v.b + r.b, n: v.n + r.n }), {
      i: 0,
      a: 0,
      b: 0,
      n: 0,
    });
    ok.splice(0, ok.length, national);
  }
  const best = ok[0],
    second = ok[1];
  const winners = ok.filter((r) => r.n === best.n);
  if (rank && change && best.n <= 0)
    return 'No se observa un aumento entre las entidades con desglose completo.';
  const name = winners.map((r) => states[r.i]).join(' y ');
  const scope = [sector?.[2], label && `${label} personas ocupadas`].filter(Boolean).join(' · ');
  const note = [
    rank &&
      `${ok.length} de 32 entidades con desglose completo.${ok.length === 31 ? ' Se excluye ' + states[rows.indexOf(null) + 1] + '.' : ''}`,
    change && 'Cambio neto, no aperturas.',
    (change || may) && ids.includes(25) && 'Sinaloa: mayo corregido el 1 de julio.',
  ]
    .filter(Boolean)
    .join(' ');
  if (change)
    return {
      target: best.i,
      title: `${name}: ${best.n > 0 ? '+' : ''}${fmt(best.n)} establecimientos`,
      detail: winners
        .map(
          (r) =>
            `${winners.length > 1 ? states[r.i] + ': ' : ''}${fmt(r.a)} el 20 de mayo → ${fmt(r.b)} el 25 de noviembre de 2026`,
        )
        .join(' · '),
      scope,
      note,
    };
  const date = may ? '20 de mayo de 2026' : '25 de noviembre de 2026';
  if (!rank && second)
    return {
      target: best.i,
      title: best.n === second.n ? 'Empate' : `${name}: ${fmt(best.n - second.n)} más`,
      detail: `${states[best.i]}: ${fmt(best.n)} · ${states[second.i]}: ${fmt(second.n)} establecimientos · ${date}`,
      scope,
      note,
    };
  return {
    target: best.i,
    title: `${fmt(best.n)} establecimientos`,
    detail: `${name} · ${date}`,
    scope,
    note,
  };
}
