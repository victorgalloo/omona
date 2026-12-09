import reglasJson from '../../data/agente-anuncios/reglas.json';
import { R as RI, dinero, nombrePlataforma, type Lang, type Lectura } from './informeAnuncios';

/**
 * p-022 «Agente de anuncios» · lo que tu agente te prepararía esta semana, sobre lo que lee lib/informeAnuncios.ts
 * (p-021) de tu propio archivo. Corre en el navegador, 0 tokens. Las reglas viven en data/agente-anuncios/reglas.json
 * y las lee IGUAL la entrega (~/.hermes/omona/pmf/entrega/p-022/agente.py, función `preparar`): cambia una regla ahí,
 * nunca aquí ni en el .py. La paridad la prueba `agente.py --self-test` con scripts/agente-anuncios-borrador.ts.
 * Todo cambio sale «listo para tu visto bueno»: aquí no se aplica, pausa ni publica nada.
 */

export const G = reglasJson;
export type Tipo = 'medir' | 'negativas' | 'pausar' | 'mover' | 'anuncio';
type Bi = { es: string; en: string };
export type Anuncio = { titulos: string[]; descripciones: string[] };

export type Cambio = {
  orden: number;
  tipo: Tipo;
  plataforma: string;
  nombre: string;
  monto: number | null;
  moneda: string | null;
  es: string;
  en: string;
  lista?: { es: string[]; en: string[] };
  anuncio?: { es: Anuncio; en: Anuncio };
};

export type Borrador = {
  giro: string;
  cambios: Cambio[];
  liberado: { moneda: string | null; monto: number }[];
};

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Sustituye {clave} por su valor (función: un «$» en el valor no se interpreta). */
function llenar(t: string, v: Record<string, string>): string {
  let s = t;
  for (const [k, x] of Object.entries(v)) s = s.split(`{${k}}`).join(x);
  return s;
}
function bi(t: Bi, v: (l: Lang) => Record<string, string>): Bi {
  return { es: llenar(t.es, v('es')), en: llenar(t.en, v('en')) };
}

/** ¿La búsqueda está en español? (misma regla que la entrega de p-021: letras o palabras de reglas.json de p-021) */
export function esEspanol(t: string): boolean {
  const b = t.toLowerCase();
  if ([...RI.espanol.letras].some((c) => b.includes(c))) return true;
  const ws = b.match(/[a-záéíóúñü]+/g) || [];
  return ws.some((w) => (RI.espanol.palabras as string[]).includes(w));
}

export function giroDe(id: string) {
  return G.giros.find((g) => g.id === id) || G.giros.find((g) => g.id === 'otro')!;
}

type Ok = Extract<Lectura, { ok: true }>;

/** Lecturas de p-021 + giro → borrador de cambios ordenado, cada uno con su monto. */
export function preparar(lecturas: Lectura[], giro: string): Borrador {
  const T = G.textos;
  const sueltos: Omit<Cambio, 'orden'>[] = [];
  const lib = new Map<string, { moneda: string | null; monto: number }>();
  const sumar = (m: string | null, n: number) => {
    const k = m || '';
    const x = lib.get(k) || { moneda: m, monto: 0 };
    x.monto = r2(x.monto + n);
    lib.set(k, x);
  };
  for (const l of lecturas.filter((x): x is Ok => x.ok)) {
    const $ = (n: number) => dinero(n, l.moneda);
    if (!l.tiene_resultados) {
      sueltos.push({
        tipo: 'medir', plataforma: l.plataforma, nombre: '', monto: l.gasto, moneda: l.moneda,
        ...bi(T.medir, (lg) => ({ plataforma: nombrePlataforma(l.plataforma, lg), monto: $(l.gasto) })),
      });
      continue;
    }
    const sin = l.detalle.filter((x) => (x.resultados || 0) <= 0 && x.gasto >= G.gasto_minimo);
    let libre = 0;
    if (l.nivel === 'termino') {
      const ts = sin.slice(0, G.max_negativas);
      if (ts.length) {
        const monto = r2(ts.reduce((s, x) => s + x.gasto, 0));
        const lista = { es: [] as string[], en: [] as string[] };
        for (const x of ts) (esEspanol(x.nombre) ? lista.es : lista.en).push(`[${x.nombre}]`);
        const t = ts.length === 1 ? T.negativas_una : T.negativas;
        sueltos.push({
          tipo: 'negativas', plataforma: l.plataforma, nombre: ts.length === 1 ? ts[0].nombre : '', monto, moneda: l.moneda, lista,
          ...bi(t, () => ({ n: String(ts.length), nombre: ts[0].nombre, monto: $(monto) })),
        });
        libre = monto;
      }
    } else {
      for (const x of sin.slice(0, G.max_pausar)) {
        sueltos.push({
          tipo: 'pausar', plataforma: l.plataforma, nombre: x.nombre, monto: x.gasto, moneda: l.moneda,
          ...bi(T.pausar, () => ({ nombre: x.nombre, monto: $(x.gasto) })),
        });
        libre = r2(libre + x.gasto);
      }
    }
    if (libre > 0) sumar(l.moneda, libre);
    const m = l.mejor;
    if (m && libre > 0) {
      const enCampana = (l.nivel === 'termino' || l.nivel === 'palabra') && !!m.contexto;
      const destino = enCampana ? m.contexto : m.nombre;
      sueltos.push({
        tipo: 'mover', plataforma: l.plataforma, nombre: destino, monto: libre, moneda: l.moneda,
        ...bi(enCampana ? T.mover_campana : T.mover_parte, () => ({
          monto: $(libre), destino, mejor: m.nombre, cpr: $(m.costo_por_resultado),
        })),
      });
    }
  }
  const o = G.orden_tipos as Record<Tipo, number>;
  sueltos.sort((a, b) => o[a.tipo] - o[b.tipo] || (b.monto || 0) - (a.monto || 0) || (a.nombre < b.nombre ? -1 : a.nombre > b.nombre ? 1 : 0));
  const g = giroDe(giro);
  sueltos.push({ tipo: 'anuncio', plataforma: '', nombre: g.id, monto: null, moneda: null, es: T.anuncio.es, en: T.anuncio.en, anuncio: g.anuncio });
  return { giro: g.id, cambios: sueltos.map((c, i) => ({ orden: i + 1, ...c })), liberado: [...lib.values()] };
}

export const sello = (l: Lang) => G.sello[l];
