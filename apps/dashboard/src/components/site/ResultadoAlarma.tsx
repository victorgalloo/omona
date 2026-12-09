import type { Alarma, Nivel } from '@/lib/alarma/focos';

/**
 * Producto p-020 · cómo se ve el resultado de la Alarma de tu tienda. Sin estado: lo pinta el servidor (la muestra de la
 * página, salida de armarAlarma en data/alarma-tienda/muestra.json) y el cliente (la alarma de una tienda real).
 * Los rótulos de nivel no asustan: «Revisa», «A medias», «Bien», «Para que lo veas».
 */

type Lang = 'es' | 'en';
const NIVEL: Record<Nivel, Record<Lang, string>> = {
  rojo: { es: 'Revisa', en: 'Check' },
  amarillo: { es: 'A medias', en: 'Halfway' },
  verde: { es: 'Bien', en: 'Fine' },
  info: { es: 'Para que lo veas', en: 'For you to see' },
};
const MARCA: Record<Nivel, string> = { rojo: '●', amarillo: '◐', verde: '○', info: '→' };
const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';

export function ResultadoAlarma({ a, lang }: { a: Alarma; lang: Lang }) {
  const en = lang === 'en';
  return (
    <div data-alarma={a.dominio} data-rojos={a.rojos}>
      <p className="text-sub font-semibold text-obsidian">
        {en
          ? `${a.dominio}: ${a.rojos} ${a.rojos === 1 ? 'thing' : 'things'} to check${a.amarillos ? `, ${a.amarillos} halfway` : ''}`
          : `${a.dominio}: ${a.rojos} ${a.rojos === 1 ? 'cosa por revisar' : 'cosas por revisar'}${a.amarillos ? `, ${a.amarillos} a medias` : ''}`}
      </p>
      <ol className="mt-3 divide-y divide-hair border-y border-hair">
        {a.focos.map((f) => (
          <li key={f.id} data-foco={f.id} data-nivel={f.nivel} className="py-4">
            <p className="mono-label text-graphite">
              <span aria-hidden className="mr-1.5">
                {MARCA[f.nivel]}
              </span>
              {NIVEL[f.nivel][lang]}
            </p>
            <p className="mt-1 text-body font-semibold leading-[1.4] text-obsidian">{f.titulo}</p>
            <p className="mt-1 text-base leading-[1.5] text-charcoal [overflow-wrap:anywhere]">{f.detalle}</p>
            {f.lista.length > 0 && (
              <ul className="mt-2">
                {f.lista.map((x) => (
                  <li key={x} className="py-0.5 font-mono text-base leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                    {x}
                  </li>
                ))}
              </ul>
            )}
            {f.cuesta && (
              <p className="mt-2 text-base leading-[1.5] text-obsidian">
                <strong className="font-semibold">{en ? 'What it can cost you: ' : 'Qué te puede costar: '}</strong>
                {f.cuesta}
                {f.fuente && (
                  <>
                    {' '}
                    <a href={f.fuente.url} className={ligaCls} rel="noopener" target="_blank">
                      {f.fuente.texto}
                    </a>
                  </>
                )}
              </p>
            )}
            {f.siguiente && (
              <p className="mt-1 text-base leading-[1.5] text-charcoal">
                <strong className="font-semibold text-obsidian">{en ? 'Next: ' : 'Qué sigue: '}</strong>
                {f.siguiente}
              </p>
            )}
            {f.liga && (
              <p className="mt-2 text-base">
                <a href={f.liga.url} className={ligaCls} rel={f.liga.url.startsWith('http') ? 'noopener' : undefined} target={f.liga.url.startsWith('http') ? '_blank' : undefined}>
                  {f.liga.texto} →
                </a>
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
