'use client';

import { useState } from 'react';
import type { IdAgente } from '@/lib/investigar/plan';

type Agente = { id: IdAgente; nombre: string; vi: string | null; noVi: string | null; haria: string | null; fuera: string | null };
type Resultado = { dominio: string; fecha: string; leidas: string[]; negocio: string; agentes: Agente[]; senales?: { tienda?: string | null } };
/** Tiendas en estas plataformas: se les ofrece la Alarma de tu tienda (p-020) con el dominio ya puesto. */
const TIENDAS_ALARMA = ['Shopify', 'WooCommerce', 'Tiendanube'];
type Llamado = { label: string; href: string };

const COPY = {
  es: {
    placeholder: 'tunegocio.com',
    btnRun: 'Investiga mi sitio gratis',
    btnRunning: 'Leyendo tu sitio…',
    investigue: (d: string) => `Investigué ${d}. Esto es lo que vi y lo que haría por ti:`,
    explica: 'Cada agente es un programa que trabaja solo en una parte de tu negocio. Van primero los que tienen más que hacer contigo.',
    vi: 'Vi en tu sitio:',
    noViSolo: 'No vi en tu sitio:',
    noVi: 'No vi',
    haria: 'Yo haría:',
    leidas: (n: number, f: string) => `Leí ${n} ${n === 1 ? 'archivo público' : 'archivos públicos'} de tu sitio el ${f}, sin llenar formularios. Lo que se carga después no lo veo.`,
    despues: '¿Quieres estos agentes en tu negocio? Escríbeme: te contesto yo, Victor.',
    errorDespues: 'Si quieres, lo vemos juntos por WhatsApp: te contesto yo, Victor.',
    err: 'No pude conectarme para investigar el sitio. Intenta otra vez.',
    tienda: (p: string) => `Vi que tu tienda está en ${p}. Revisa gratis si alguien puede mandar correos con su nombre:`,
    tiendaLiga: 'Correr la alarma de tu tienda',
  },
  en: {
    placeholder: 'yourbusiness.com',
    btnRun: 'Research my site free',
    btnRunning: 'Reading your site…',
    investigue: (d: string) => `I researched ${d}. Here is what I saw and what I would do for you:`,
    explica: 'Each agent is a program that works on its own on one part of your business. The ones with the most to do for you go first.',
    vi: 'I saw on your site:',
    noViSolo: "I didn't see on your site:",
    noVi: "I didn't see",
    haria: "I'd do:",
    leidas: (n: number, f: string) => `I read ${n} public ${n === 1 ? 'file' : 'files'} from your site on ${f}, without filling in any form. What loads later I can't see.`,
    despues: 'Want these agents in your business? Write to me: Victor answers, not a bot.',
    errorDespues: 'If you like, we can look at it together on WhatsApp: Victor answers.',
    err: "I couldn't connect to research the site. Try again.",
    tienda: (p: string) => `I saw your store runs on ${p}. Check for free whether anyone can send emails with its name:`,
    tiendaLiga: 'Run your store alarm',
  },
};

/**
 * Campo del héroe y del cierre de la portada: corre `POST /api/investigar` y enseña el plan por agente. Mismo molde
 * que `DiagnosticoVisibilidad campo` (solo el campo y el botón; resultado en un `<div>` hermano del formulario, que
 * dentro de la banda azul se pinta como panel blanco). `llamado` = el mismo llamado que ya usa la portada: va debajo
 * del resultado y debajo del aviso cuando el sitio no se pudo leer.
 */
import { Pausa } from './Pausa';

export function InvestigadorDominio(props: Parameters<typeof InvestigadorDominioActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} id={props.id ?? "verificador"} />;
  return <InvestigadorDominioActivo {...props} />;
}

function InvestigadorDominioActivo({
  lang = 'es',
  id = 'verificador',
  boton,
  llamado,
  herramienta = true,
}: {
  lang?: 'es' | 'en';
  id?: string;
  boton?: string;
  llamado: Llamado;
  /** Expone el formulario como herramienta WebMCP. Solo uno por página: los nombres no se repiten. */
  herramienta?: boolean;
}) {
  const t = COPY[lang];
  const [dominio, setDominio] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [res, setRes] = useState<Resultado | null>(null);

  async function correr(d: string) {
    setError(null);
    setRes(null);
    setCargando(true);
    try {
      const r = await fetch('/api/investigar', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ dominio: d, lang }),
      });
      const j = await r.json();
      if (!r.ok || !j.ok) setError(j.error || t.err);
      else setRes(j);
    } catch {
      setError(t.err);
    } finally {
      setCargando(false);
    }
  }

  const fecha = (iso: string) => {
    const [a, m, d] = iso.split('-').map(Number);
    return new Date(Date.UTC(a, m - 1, d, 12)).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  };

  const Llamado = ({ texto }: { texto: string }) => (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-body font-semibold">{texto}</p>
      <a href={llamado.href} className="btn-fill shrink-0">
        {llamado.label}
      </a>
    </div>
  );

  return (
    <section id={id} aria-label={boton ?? t.btnRun} className="scroll-mt-24">
      <form
        toolname={herramienta ? 'investigate_website' : undefined}
        tooldescription={
          herramienta
            ? "Reads a business website (homepage, robots.txt and up to two linked pages, read-only, no AI) and shows what Omona's digital employees could do for that business. Free."
            : undefined
        }
        onSubmit={(e) => {
          e.preventDefault();
          void correr(dominio);
        }}
        className="max-w-[680px]"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="campo flex min-w-0 flex-1 items-center px-5">
            <span className="select-none text-body text-graphite">https://</span>
            <input
              type="text"
              name="domain"
              toolparamdescription={herramienta ? 'Website domain of the business, e.g. example.com' : undefined}
              required
              value={dominio}
              onChange={(e) => setDominio(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              autoCapitalize="none"
              spellCheck={false}
              className="min-h-[46px] w-full min-w-0 bg-transparent text-body text-obsidian placeholder:text-graphite focus:outline-none"
            />
          </div>
          <button type="submit" disabled={cargando} className="btn-fill btn-campo shrink-0">
            {cargando ? t.btnRunning : boton ?? t.btnRun}
          </button>
        </div>
      </form>

      <div aria-live="polite" className="sr-only">
        {cargando ? t.btnRunning : error ? error : res ? t.investigue(res.dominio) : ''}
      </div>

      {error && (
        <div data-investigador="error" className="mt-6 text-left">
          <p className="text-body font-semibold text-obsidian">{error}</p>
          <Llamado texto={t.errorDespues} />
        </div>
      )}

      {res && (
        <div data-investigador="plan" className="mt-8 text-left">
          <p className="text-base">{t.investigue(res.dominio)}</p>
          <p className="mt-1 break-words text-sub font-semibold text-obsidian">«{res.negocio}»</p>
          <p className="mt-2 text-base">{t.explica}</p>
          <ol className="mt-4 divide-y divide-hair border-y border-hair">
            {res.agentes.map((a) => (
              <li key={a.id} data-agente={a.id} className="py-4">
                <p className="text-body font-semibold text-obsidian">{a.nombre}</p>
                {a.vi ? (
                  <p className="mt-1 break-words text-base">
                    <strong className="font-semibold">{t.vi}</strong> {a.vi}
                    {a.noVi ? ` ${t.noVi} ${a.noVi}` : ''}
                  </p>
                ) : a.noVi ? (
                  <p className="mt-1 break-words text-base">
                    <strong className="font-semibold">{t.noViSolo}</strong> {a.noVi}
                  </p>
                ) : null}
                {a.haria && (
                  <p className="mt-1 text-base">
                    <strong className="font-semibold">{t.haria}</strong> {a.haria}
                  </p>
                )}
                {a.fuera && <p className="mt-1 text-base">{a.fuera}</p>}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-base">{t.leidas(res.leidas.length, fecha(res.fecha))}</p>
          {res.senales?.tienda && TIENDAS_ALARMA.includes(res.senales.tienda) && (
            <p data-investigador="alarma" className="mt-4 border-y border-hair py-3 text-base">
              {t.tienda(res.senales.tienda)}{' '}
              <a href={`${lang === 'en' ? '/en/ecommerce-security' : '/seguridad-tienda-en-linea'}?dominio=${encodeURIComponent(res.dominio)}#alarma`} className="font-semibold underline underline-offset-4">
                {t.tiendaLiga} →
              </a>
            </p>
          )}
          <Llamado texto={t.despues} />
        </div>
      )}
    </section>
  );
}