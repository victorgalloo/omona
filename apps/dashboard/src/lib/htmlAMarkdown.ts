/**
 * HTML → Markdown para agentes (10-dic-2026). Lo usa `app/md/[[...ruta]]/route.ts`:
 * cuando un agente pide una página con `Accept: text/markdown`, se lee el HTML que
 * ya sirve el sitio y se convierte aquí. Así el Markdown sale de la misma página,
 * nunca de un texto aparte que se desactualice.
 *
 * Sin dependencias: un lector de etiquetas secuencial que entiende lo que usan las
 * páginas del sitio (encabezados, párrafos, listas, ligas, tablas, <details>, código).
 * Solo convierte el contenido de <main>; menú, pie, scripts, SVG y formularios
 * (botones, campos) quedan fuera.
 */

const ENTIDADES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  hellip: '…',
  mdash: '—',
  ndash: '–',
  laquo: '«',
  raquo: '»',
  rsquo: '’',
  lsquo: '‘',
  rdquo: '”',
  ldquo: '“',
  middot: '·',
  times: '×',
  copy: '©',
  reg: '®',
  trade: '™',
};

export function decodificar(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === '#') {
      const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return ENTIDADES[e.toLowerCase()] ?? m;
  });
}

/** Bloques que se tiran enteros, con todo lo que traen dentro. */
const FUERA = /<(script|style|noscript|template|svg|iframe|button|select|textarea|nav|footer|form)\b[^>]*>[\s\S]*?<\/\1\s*>/gi;

function atributo(tag: string, nombre: string): string | null {
  const m = new RegExp(`\\s${nombre}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i').exec(tag);
  return m ? decodificar(m[2] ?? m[3] ?? m[4] ?? '') : null;
}

function absoluta(href: string, base: string): string {
  try {
    return new URL(href, base).toString();
  } catch {
    return href;
  }
}

type Celda = string[];

/**
 * Convierte el HTML de una página a Markdown. `base` = URL de la página (para volver
 * absolutas las ligas). Devuelve solo el cuerpo; el título lo pone quien llama.
 */
export function htmlAMarkdown(html: string, base: string): string {
  const main = /<main\b[^>]*>([\s\S]*?)<\/main\s*>/i.exec(html);
  let cuerpo = main ? main[1] : (/<body\b[^>]*>([\s\S]*?)<\/body\s*>/i.exec(html)?.[1] ?? html);
  cuerpo = cuerpo.replace(/<!--[\s\S]*?-->/g, '');
  // Dos pasadas: un bloque de fuera puede venir anidado dentro de otro.
  cuerpo = cuerpo.replace(FUERA, ' ').replace(FUERA, ' ');

  const salida: string[] = [];
  let linea = '';
  const listas: ('ul' | 'ol')[] = [];
  const contadores: number[] = [];
  let enPre = 0;
  let liga: { href: string; texto: string } | null = null;
  let tabla: { filas: Celda[]; fila: Celda | null; celda: string | null } | null = null;
  let oculto = 0; // dentro de un elemento con aria-hidden o hidden

  const escribir = (t: string) => {
    if (oculto) return;
    if (tabla && tabla.celda !== null) {
      tabla.celda += t;
      return;
    }
    if (liga) {
      liga.texto += t;
      return;
    }
    linea += t;
  };
  const cortar = (blanco = true) => {
    const l = linea.replace(/[ \t]+/g, ' ').trim();
    if (l) salida.push(l);
    if (blanco && salida.length && salida[salida.length - 1] !== '') salida.push('');
    linea = '';
  };

  const tokens = cuerpo.match(/<[^>]+>|[^<]+/g) ?? [];
  const pilaOculto: string[] = [];
  for (const tok of tokens) {
    if (tok[0] !== '<') {
      const texto = decodificar(tok);
      escribir(enPre ? texto : texto.replace(/\s+/g, ' '));
      continue;
    }
    const m = /^<\s*(\/)?\s*([a-z0-9]+)/i.exec(tok);
    if (!m) continue;
    const cierre = Boolean(m[1]);
    const tag = m[2].toLowerCase();
    const vacio = /\/\s*>$/.test(tok) || ['br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'wbr'].includes(tag);

    // Elementos ocultos a la vista (aria-hidden / hidden) y escenas con datos ficticios (data-ficticio): fuera, con su contenido.
    if (!cierre && !vacio && (/\saria-hidden\s*=\s*["']?true/i.test(tok) || /\s(hidden|data-ficticio)(\s|>|=)/i.test(tok))) {
      oculto++;
      pilaOculto.push(tag);
      continue;
    }
    if (oculto) {
      if (!cierre && !vacio && tag === pilaOculto[pilaOculto.length - 1]) pilaOculto.push(tag);
      else if (cierre && tag === pilaOculto[pilaOculto.length - 1]) {
        pilaOculto.pop();
        if (!pilaOculto.length) oculto = 0;
      }
      continue;
    }

    switch (tag) {
      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6':
        if (cierre) cortar();
        else {
          cortar();
          linea = '#'.repeat(Number(tag[1])) + ' ';
        }
        break;
      case 'p':
      case 'div':
      case 'section':
      case 'article':
      case 'header':
      case 'aside':
      case 'figure':
      case 'figcaption':
      case 'blockquote':
      case 'dl':
      case 'details':
        if (!tabla) cortar();
        break;
      case 'dt':
      case 'dd':
        if (!tabla) cortar(false);
        break;
      case 'summary':
        if (cierre) {
          linea = linea.trim() ? `**${linea.trim()}**` : linea;
          cortar();
        } else cortar();
        break;
      case 'br':
        if (tabla && tabla.celda !== null) tabla.celda += ' ';
        else cortar(false);
        break;
      case 'hr':
        cortar();
        salida.push('---', '');
        break;
      case 'ul':
      case 'ol':
        if (cierre) {
          listas.pop();
          contadores.pop();
          cortar(listas.length === 0);
        } else {
          cortar(false);
          listas.push(tag);
          contadores.push(0);
        }
        break;
      case 'li':
        if (cierre) cortar(false);
        else {
          cortar(false);
          const n = listas.length - 1;
          const sangria = '  '.repeat(Math.max(0, n));
          if (listas[n] === 'ol') {
            contadores[n] += 1;
            linea = `${sangria}${contadores[n]}. `;
          } else linea = `${sangria}- `;
        }
        break;
      case 'a':
        if (cierre) {
          if (liga) {
            const t = liga.texto.replace(/\s+/g, ' ').trim();
            const href = liga.href;
            liga = null;
            if (t && href && !href.startsWith('javascript:')) escribir(href.startsWith('#') ? t : `[${t}](${href})`);
            else if (t) escribir(t);
          }
        } else {
          const href = atributo(tok, 'href');
          liga = { href: href ? (href.startsWith('#') ? href : absoluta(href, base)) : '', texto: '' };
        }
        break;
      case 'img': {
        const alt = (atributo(tok, 'alt') || '').trim();
        const src = atributo(tok, 'src');
        if (alt && src) escribir(`![${alt}](${absoluta(src, base)})`);
        break;
      }
      case 'strong':
      case 'b':
        if (!enPre) escribir('**');
        break;
      case 'em':
      case 'i':
        if (!enPre) escribir('_');
        break;
      case 'code':
        if (!enPre) escribir('`');
        break;
      case 'pre':
        if (cierre) {
          enPre--;
          salida.push(...linea.replace(/^\n+|\s+$/g, '').split('\n'), '```', '');
          linea = '';
        } else {
          cortar();
          enPre++;
          salida.push('```');
        }
        break;
      case 'table':
        if (cierre) {
          if (tabla) {
            const filas = tabla.filas.filter((f) => f.length);
            tabla = null;
            if (filas.length) {
              const ancho = Math.max(...filas.map((f) => f.length));
              const fila = (f: Celda) => `| ${Array.from({ length: ancho }, (_, i) => (f[i] ?? '').replace(/\|/g, '\\|')).join(' | ')} |`;
              salida.push(fila(filas[0]), `| ${Array.from({ length: ancho }, () => '---').join(' | ')} |`, ...filas.slice(1).map(fila), '');
            }
          }
        } else {
          cortar();
          tabla = { filas: [], fila: null, celda: null };
        }
        break;
      case 'tr':
        if (tabla) {
          if (cierre) {
            if (tabla.fila) tabla.filas.push(tabla.fila);
            tabla.fila = null;
          } else tabla.fila = [];
        }
        break;
      case 'td':
      case 'th':
        if (tabla) {
          if (cierre) {
            if (tabla.celda !== null) (tabla.fila ??= []).push(tabla.celda.replace(/\s+/g, ' ').trim());
            tabla.celda = null;
          } else tabla.celda = '';
        }
        break;
      default:
        break;
    }
  }
  cortar();
  return salida
    .join('\n')
    .replace(/\*\*\s*\*\*/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Título y descripción de la página (del <head>). */
export function cabezaHtml(html: string): { titulo: string; descripcion: string; canonical: string | null } {
  const titulo = decodificar(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? '').trim();
  const meta = /<meta\b[^>]*name=["']description["'][^>]*>/i.exec(html)?.[0] ?? '';
  const can = /<link\b[^>]*rel=["']canonical["'][^>]*>/i.exec(html)?.[0] ?? '';
  return {
    titulo,
    descripcion: meta ? (atributo(meta, 'content') || '').trim() : '',
    canonical: can ? atributo(can, 'href') : null,
  };
}
