// INEGI DENUE, https://omona-denue.victor-3aa.workers.dev/v1/evolucion.json
// SHA256 7e5da3549379b7f8520174592df949fbec6984784b644d20846f21ebe2255661
// Entidad → zona → [SCIAN, estrato, mayo, noviembre]. Grupos disjuntos, piso 20.
import cube from './denue2026.json';
export const questions = [
  '¿Cuántos comercios minoristas de Jalisco tienen hasta 5 personas trabajando?',
  '¿En qué estado aumentó más el número de establecimientos manufactureros de mayo a noviembre de 2026?',
  '¿Hay más establecimientos de construcción con 11 a 30 personas en Jalisco o en Guanajuato?',
  '¿Cómo cambió el número de establecimientos en Guanajuato de mayo a noviembre de 2026?',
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
export type Local = {
  target: number;
  targets: number[];
  title: string;
  detail: string;
  scope: string;
  note: string;
};
export function resolve(value: string, states: string[]): Local | string | undefined {
  if (value.length > 110) return 'Acorta la pregunta a 110 caracteres.';
  let text = clean(value);
  if (!text || /[^a-z0-9 ]/.test(text)) return;
  if (/\b(abrio|abrieron|aperturas?)\b/.test(text))
    return 'No contamos aperturas. Puedes comparar los totales de mayo y noviembre de 2026.';
  if (/\b(educacion|escuelas?|servicios educativos)\b/.test(text))
    return 'Esta consulta no incluye servicios educativos.';
  if (/\bempresas?\b/.test(text) && !/\brfc\b/.test(text))
    return 'Aquí contamos establecimientos. Una empresa puede tener varios.';
  if (/\b(guadalajara|municipios?|leon|monterrey)\b/.test(text.replace(/nuevo leon/g, '')))
    return 'Puedes consultar estados, no municipios. Prueba con Guanajuato.';
  if (
    /\b(enero|febrero|marzo|abril|junio|julio|agosto|septiembre|octubre|diciembre|20(?!26)\d\d)\b/.test(text)
  )
    return 'Solo tenemos datos de mayo y noviembre de 2026.';
  if (sectors.filter(([re]) => re.test(text)).length > 1) return 'Consulta un giro a la vez.';
  if (/^como cambio guanajuato de mayo a noviembre de 2026$/.test(text))
    text = 'como cambio el numero de establecimientos en guanajuato de mayo a noviembre de 2026';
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
    /\b(hasta (?:5|cinco|10)|(?:0|cero) a (?:5|cinco)|5 o menos|menos de 6|mas de (?:5|10|30|50|100|250)|(?:de |entre )?\d+ (?:a|y) \d+|251 y mas) (?:empleados?|trabajadores?|personas(?: ocupadas| trabajando)?|ocupados?)\b/,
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
    return 'Indica un rango, por ejemplo, de 11 a 30 personas.';
  if (/\b(?:mayo|noviembre)\b/.test(text) && /\b2026\b.*\b2026\b/.test(text) && !/mayo.*noviembre/.test(text))
    return;
  if (label && !sizes.length) return 'No tenemos ese rango. Prueba con 0 a 5 o 11 a 30 personas.';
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
      /\b(?:como|en|que|cual|estado|entidad|donde|hay|tiene|tienen|existen|cuantos|cuantas|cuanto|el|la|de|del|al|a|con|entre|o|y|vs|contra|frente|compara|comparar|mas|mayor|numero|total|cantidad|establecimientos?|negocios?|locales|unidades economicas|lugar|ramo|estrato|aumento|aumentaron|crecio|crecieron|gano|cambio|cambiaron|incremento|subio|crecimiento|variacion|mayo|noviembre|2026)\b/g,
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
    return 'Los datos agrupan parte de lo que pides. No hay una cifra exacta. Prueba con otro estado o sin indicar el tamaño.';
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
    change && 'La diferencia no indica cuántos abrieron.',
    (change || may) && ids.includes(25) && 'Sinaloa: mayo corregido el 1 de julio.',
  ]
    .filter(Boolean)
    .join(' ');
  if (change && !rank)
    return {
      target: best.i,
      targets: (rank ? winners : ok).map((r) => r.i),
      title: `${name} pasó de ${fmt(best.a)} a ${fmt(best.b)} establecimientos: ${best.n === 0 ? 'sin cambio' : fmt(Math.abs(best.n)) + (best.n > 0 ? ' más' : ' menos')}.`,
      detail: 'Del 20 de mayo al 25 de noviembre de 2026.',
      scope,
      note,
    };
  if (change)
    return {
      target: best.i,
      targets: (rank ? winners : ok).map((r) => r.i),
      title: `${name}: ${fmt(best.n)} establecimientos más`,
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
      targets: (rank ? winners : ok).map((r) => r.i),
      title:
        best.n === second.n
          ? 'Empate'
          : `${name} tiene ${fmt(best.n - second.n)} más que ${states[second.i]}.`,
      detail: `${states[best.i]}: ${fmt(best.n)} · ${states[second.i]}: ${fmt(second.n)} establecimientos · ${date}`,
      scope,
      note,
    };
  return {
    target: best.i,
    targets: (rank ? winners : ok).map((r) => r.i),
    title: `${fmt(best.n)} establecimientos`,
    detail: `${name} · ${date}`,
    scope,
    note,
  };
}
