// Only disjoint, fixed panels of previously public annual state aggregates.
export const industries = ['311', '315', '326', '337'] as const;
export const zones = ['all', 'border', 'rest'] as const;
export const metrics = ['sum', 'mean', 'growth'] as const;
export const years = [2022, 2023, 2024, 2025] as const;
export const labels = {
  '311': ['Alimentos', 'Food'],
  '315': ['Prendas de vestir', 'Apparel'],
  '326': ['Plástico y hule', 'Plastics and rubber'],
  '337': ['Muebles y afines', 'Furniture and related goods'],
};
type Industry = (typeof industries)[number];
export type Plan = {
  metric: (typeof metrics)[number];
  zone: (typeof zones)[number];
  sector: Industry | 'all';
  from: number;
  to: number;
};
export function valid(p: unknown): p is Plan {
  if (
    !p ||
    typeof p !== 'object' ||
    Object.getPrototypeOf(p) !== Object.prototype ||
    Object.keys(p).sort().join() !== 'from,metric,sector,to,zone'
  )
    return false;
  const a = p as Plan;
  return (
    metrics.includes(a.metric) &&
    zones.includes(a.zone) &&
    (a.sector === 'all' || industries.includes(a.sector)) &&
    years.some((y) => y === a.from) &&
    years.some((y) => y === a.to) &&
    a.from <= a.to &&
    (a.metric !== 'growth' || a.from < a.to)
  );
}
const terms: Record<string, Plan['sector']> = {
  alimentos: '311',
  food: '311',
  ropa: '315',
  'prendas de vestir': '315',
  apparel: '315',
  clothing: '315',
  plasticos: '326',
  'plastico y hule': '326',
  plastics: '326',
  'plastics and rubber': '326',
  muebles: '337',
  furniture: '337',
  sectores: 'all',
  industries: 'all',
  sectors: 'all',
};
// Consume the entire input. No searching for fragments inside arbitrary text.
export function interpret(raw: unknown): Plan | null {
  if (typeof raw !== 'string' || raw.length > 140 || !/^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ0-9 ¿?]+$/.test(raw))
    return null;
  let text = raw
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/^¿|\?$/g, '')
    .replace(/ +/g, ' ')
    .trim();
  const period = text.match(
    / (?:(?:en|de|entre|in|from|between) )?(202[2-5])(?: (?:a|y|to|and|vs) (202[2-5]))?$/,
  );
  if (period) text = text.slice(0, period.index);
  const zone = text.match(
    / (?:en la frontera norte|frontera norte|on the northern border|northern border|en el resto del pais|outside the northern border)$/,
  )?.[0];
  if (zone) text = text.slice(0, -zone.length);
  const action = text.match(
    /^(cuanto crecieron las exportaciones|que sector crecio mas|donde crecieron mas las exportaciones|crecimiento de exportaciones|how much did exports grow|which industry grew most|export growth|promedio de exportaciones|exportaciones promedio|average exports|mean exports|cuanto se exporto|cuanto exporto|compara exportaciones|compara sectores|exportaciones|compare exports|compare industries|how much was exported|exports|suma de exportaciones)(?: (?:de |por |of |by |in )?(.+))?$/,
  );
  if (!action) return null;
  const metric = /creci|grow|grew/.test(action[1])
    ? 'growth'
    : /promedio|mean|average/.test(action[1])
      ? 'mean'
      : 'sum';
  const term = action[2];
  if (term && !Object.hasOwn(terms, term)) return null;
  if (term && /sector crecio|industry grew|compara sectores|compare industries/.test(action[1])) return null;
  const to = Number(period?.[2] ?? period?.[1] ?? 2025);
  const from = period?.[2] ? Number(period[1]) : metric === 'growth' ? to - 1 : to;
  const p = {
    metric,
    sector: term ? terms[term] : 'all',
    zone: !zone ? 'all' : /resto|outside/.test(zone) ? 'rest' : 'border',
    from,
    to,
  };
  return valid(p) ? p : null;
}
const border = ['Baja California', 'Sonora', 'Chihuahua', 'Coahuila de Zaragoza', 'Nuevo León', 'Tamaulipas'];
type Series = { id: string; estado: string; sector: string; valores: (number | null)[] };
export function calculate(plan: Plan, data: Series[]) {
  if (!valid(plan) || !Array.isArray(data) || data.length !== 89) return [];
  const keys = new Set<string>(),
    ids = new Set<string>();
  for (const r of data) {
    const key = r?.sector + ':' + r?.estado;
    if (
      !r ||
      !industries.some((i) => i === r.sector) ||
      typeof r.estado !== 'string' ||
      !/^[A-Za-zÁÉÍÓÚÑáéíóúñ ]{3,50}$/.test(r.estado) ||
      typeof r.id !== 'string' ||
      !/^etef-[a-f0-9]{12}$/.test(r.id) ||
      ids.has(r.id) ||
      keys.has(key) ||
      !Array.isArray(r.valores) ||
      r.valores.length !== 4 ||
      !Array.from(r.valores).every((v) => v === null || (Number.isSafeInteger(v) && v > 0 && v <= 1e10))
    )
      return [];
    keys.add(key);
    ids.add(r.id);
  }
  const result = [];
  for (const sector of industries) {
    if (plan.sector !== 'all' && sector !== plan.sector) continue;
    const complete = data.filter((r) => r.sector === sector && !r.valores.includes(null));
    const north = complete.filter((r) => border.includes(r.estado));
    const rest = complete.filter((r) => !border.includes(r.estado));
    // Suppress complements too; never vary cohort membership by selected year.
    if (Math.min(north.length, rest.length) < 5) return [];
    const cohort = { border: north, rest, all: complete }[plan.zone];
    const value = (year: number) =>
      cohort.reduce((a, r) => a + Number(r.valores[year - 2022]), 0) /
      (plan.metric === 'mean' ? cohort.length : 1);
    const start = value(plan.from),
      end = value(plan.to),
      change = end - start,
      rate = (100 * change) / start;
    if (![start, end, change, rate].every(Number.isFinite)) return [];
    result.push({ sector, start, end, change, rate, series: cohort.map((r) => r.id) });
  }
  return result.sort((a, b) => (plan.metric === 'growth' ? b.rate - a.rate : b.end - a.end));
}
