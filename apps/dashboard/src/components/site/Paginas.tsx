import { getNotas } from '@/lib/notas';
import { SECCIONES } from '@/lib/portada';
import { GRUPOS, LEGALES, NOTAS_PORTADA, type Pagina } from '@/lib/secciones';
import s from './Portada.module.css';

/** Todas las páginas del sitio, a la vista y agrupadas por lo que la persona busca. La lista vive en `lib/secciones.ts`. */
export function Paginas() {
  const notas = getNotas();
  const blog: Pagina[] = [
    { href: '/blog', label: 'Todas las notas', linea: `${notas.length} guías con números que medimos nosotros.` },
    ...NOTAS_PORTADA.flatMap((slug) => notas.filter((n) => n.slug === slug).map((n) => ({ href: `/blog/${slug}`, label: n.title }))),
  ];
  return (
    <section aria-labelledby="todo" className={`${s.marco} ${s.paginas}`}>
      <h2 id="todo">{SECCIONES.todo}</h2>
      <div className={s.grupos}>
        {[...GRUPOS, { titulo: 'Blog', paginas: blog }].map(({ titulo, paginas }) => (
          <div key={titulo} className={s.grupo}>
            <h3>{titulo}</h3>
            <ul>
              {paginas.filter((x) => !x.soloMenu).map(({ href, label, linea, precio, id }) => (
                <li key={href}>
                  <a href={href} id={id}>
                    <b>{label}</b>
                    {linea && <span className={s.linea}>{linea}</span>}
                    {precio && <span className={s.precio}>{precio}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className={s.legales}>{LEGALES.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}</p>
    </section>
  );
}
