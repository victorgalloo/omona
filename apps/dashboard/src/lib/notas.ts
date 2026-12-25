/**
 * Notas de ingeniería del blog (data/notas/*.md).
 *
 * A diferencia del corpus GEO (data/geo), estas piezas las firma una persona,
 * salen de trabajo real (PRs, mediciones) y traen frontmatter explícito:
 *
 *   ---
 *   title: …            (también el <title>)
 *   description: …      (meta description, ≤160)
 *   date: 2026-11-22    (datePublished)
 *   updated: …          (opcional, dateModified)
 *   tags: a, b, c
 *   prs: owner/repo#123, owner/repo#456
 *   image: /blog/<slug>/visual.svg   (visual original de la nota)
 *   imageAlt: …
 *   imageMovil: …       (opcional, el mismo visual en vertical para pantallas de hasta 640 px)
 *   imageCompartir: …   (opcional, PNG 1200×630 que reemplaza la tarjeta de texto al compartir)
 *   lang: es | en       (opcional, default es; en = nota en inglés en-US)
 *   alternate: <slug>   (opcional, la misma nota en el otro idioma → hreflang recíproco)
 *   dataset: /datos/x.csv (opcional, estudio con datos agregados → nodo Dataset en JSON-LD)
 *   faq: si             (opcional: la sección «## Preguntas frecuentes», con párrafos
 *                        «**¿Pregunta?** Respuesta», se emite también como FAQPage)
 *   ---
 *
 * Reglas (skill omona-tech): capa de experiencia completa, nunca «merged» si
 * no lo está, sin nombres de clientes.
 */
import fs from 'fs';
import path from 'path';

export interface Nota {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  tags: string[];
  prs: { repo: string; number: number; url: string; key: string }[];
  image: string | null;
  imageAlt: string;
  imageMovil: string | null;
  imageCompartir: string | null;
  /** Idioma de la nota (frontmatter `lang`, default es). */
  lang: 'es' | 'en';
  /** Slug de la misma nota en el otro idioma (frontmatter `alternate`). */
  alternate: string | null;
  /** CSV público de agregados (frontmatter `dataset`): la nota es un estudio citable → nodo Dataset en JSON-LD. */
  dataset: string | null;
  cobertura: string | null;
  /** Preguntas frecuentes visibles (solo con `faq: si`) → nodo FAQPage en JSON-LD. */
  faq: { q: string; a: string }[];
  /** Markdown sin frontmatter ni el H1. */
  body: string;
  h1: string;
  palabras: number;
}

const DIR = path.join(process.cwd(), 'data', 'notas');

function parse(file: string): Nota {
  const raw = fs.readFileSync(file, 'utf8');
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
  if (!m) throw new Error(`Nota sin frontmatter: ${file}`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
  }
  let body = m[2].trim();
  let h1 = meta.title;
  const h = /^# (.+)\n/.exec(body);
  if (h) {
    h1 = h[1].trim();
    body = body.slice(h[0].length).trim();
  }
  const prs = (meta.prs || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((key) => {
      const [repo, n] = key.split('#');
      return { repo, number: Number(n), key, url: `https://github.com/${repo}/pull/${n}` };
    });
  return {
    slug: path.basename(file, '.md'),
    title: meta.title,
    description: meta.description,
    date: meta.date,
    updated: meta.updated || meta.date,
    tags: (meta.tags || '').split(',').map((s) => s.trim()).filter(Boolean),
    prs,
    image: meta.image || null,
    imageAlt: meta.imageAlt || '',
    imageMovil: meta.imageMovil || null,
    imageCompartir: meta.imageCompartir || null,
    lang: meta.lang === 'en' ? 'en' : 'es',
    alternate: meta.alternate || null,
    dataset: meta.dataset || null,
    cobertura: meta.cobertura || null,
    faq: meta.faq === 'si' ? leerFaq(body) : [],
    body,
    h1,
    palabras: body.split(/\s+/).filter(Boolean).length,
  };
}

/** Lee «## Preguntas frecuentes» (o «## Frequently asked questions» en notas en inglés): cada párrafo «**¿…?** respuesta» es una pregunta. */
function leerFaq(body: string): { q: string; a: string }[] {
  const m = /^## (?:Preguntas frecuentes|Frequently asked questions)\s*\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(body);
  if (!m) return [];
  const limpio = (s: string) =>
    s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*|`/g, '').replace(/\s+/g, ' ').trim();
  return m[1]
    .split(/\n\s*\n/)
    .map((p) => /^\*\*(¿?[^*]+\?)\*\*\s*([\s\S]+)$/.exec(p.trim()))
    .filter((x): x is RegExpExecArray => !!x)
    .map((x) => ({ q: limpio(x[1]), a: limpio(x[2]) }));
}

let cache: Nota[] | null = null;

export function getNotas(): Nota[] {
  if (cache) return cache;
  const items = fs.existsSync(DIR)
    ? fs.readdirSync(DIR).filter((f) => f.endsWith('.md')).map((f) => parse(path.join(DIR, f)))
    : [];
  items.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
  cache = items;
  return items;
}

export function getNota(slug: string): Nota | undefined {
  return getNotas().find((n) => n.slug === slug);
}

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export function fechaCorta(iso: string): string {
  const [y, mo, d] = iso.split('-').map(Number);
  return `${d} ${MESES[mo - 1]} ${y}`;
}

/**
 * hreflang de una nota: es-US/es-MX → versión en español, en-US → versión en
 * inglés (si existe `alternate`), x-default → español. Recíproco en ambas.
 */
export function notaLanguages(n: Nota, base: string): Record<string, string> {
  const self = `${base}/blog/${n.slug}`;
  const alt = n.alternate && getNota(n.alternate) ? `${base}/blog/${n.alternate}` : null;
  const es = n.lang === 'es' ? self : alt;
  const en = n.lang === 'en' ? self : alt;
  const out: Record<string, string> = {};
  if (es) {
    out['es-US'] = es;
    out['es-MX'] = es;
  }
  if (en) out['en-US'] = en;
  out['x-default'] = es ?? self;
  return out;
}
