'use client';

import { useRef, useState } from 'react';
import { TIPOS, documentosDe, ligaWhatsApp, listaCelular, organizer, type Datos, type Lang } from '@/lib/taxes';

/**
 * Producto p-013 · herramienta gratis: el tax organizer de cada cliente en español y en inglés (0 tokens, sin servidor).
 * Reglas: data/agente-documentos-taxes/reglas.json vía src/lib/taxes.ts (las mismas que usa la entrega en Python).
 * El organizer se arma a la vista mientras el preparador marca los tipos de cliente. Al primer cambio (o al copiar,
 * descargar, imprimir o abrir WhatsApp) manda un «uso» a /api/interes, una vez por carga y sin datos; ?prueba=1 no lo manda.
 */

const PRODUCTO = 'p-013';

const TXT = {
  es: {
    oficina: 'Nombre de tu oficina',
    oficinaPh: 'Taxes Garza',
    cliente: 'Nombre del cliente (opcional)',
    clientePh: 'María López',
    tipos: 'Tipo de cliente (marca todos los que apliquen)',
    canal: 'Cómo te mandan los papeles (opcional)',
    canalPh: 'Vacío = súbelos al portal de la oficina o tráelos en persona',
    ninguno: 'Marca al menos un tipo de cliente.',
    resH: { es: 'Organizer en español', en: 'Organizer en inglés' } as Record<Lang, string>,
    copiar: 'Copiar',
    copiado: 'Copiado',
    descargar: 'Descargar .txt',
    imprimir: 'Imprimir / guardar en PDF',
    wa: 'Mandar la lista por WhatsApp ↗',
    docsH: 'Los papeles que elegiste, con su página del IRS',
    irs: 'Qué es (IRS) ↗',
    aviso: 'Lista informativa, no es asesoría fiscal. Tú decides qué le pides a cada cliente.',
    agente: 'Esto lo haces tú una vez por cliente. El agente te dice cada mañana qué papel le falta a cada quien: ',
    agenteLiga: 'ver qué te llega',
  },
  en: {
    oficina: 'Your office name',
    oficinaPh: 'Garza Tax Services',
    cliente: 'Client name (optional)',
    clientePh: 'Kevin Brooks',
    tipos: 'Client type (check all that apply)',
    canal: 'How clients get papers to you (optional)',
    canalPh: 'Empty = upload them to the office portal or bring them in person',
    ninguno: 'Check at least one client type.',
    resH: { en: 'Tax organizer in English', es: 'Tax organizer in Spanish' } as Record<Lang, string>,
    copiar: 'Copy',
    copiado: 'Copied',
    descargar: 'Download .txt',
    imprimir: 'Print / save as PDF',
    wa: 'Send the list by WhatsApp ↗',
    docsH: 'The papers you picked, with their IRS page',
    irs: 'What it is (IRS) ↗',
    aviso: 'Informational list, not tax advice. You decide what to ask each client for.',
    agente: 'You do this once per client. Every morning the agent tells you which paper each client is missing: ',
    agenteLiga: 'see what you get',
  },
};

const ARCHIVO: Record<Lang, string> = { es: 'organizer-de-impuestos.txt', en: 'tax-organizer.txt' };

const inCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';
const lblCls = 'block text-base font-semibold text-grafito';

function Copiar({ texto, t, alUsar }: { texto: string; t: (typeof TXT)['es']; alUsar: () => void }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={() => {
        alUsar();
        navigator.clipboard?.writeText(texto).then(
          () => {
            setOk(true);
            setTimeout(() => setOk(false), 1800);
          },
          () => {},
        );
      }}
    >
      {ok ? t.copiado : t.copiar}
    </button>
  );
}

export function GeneradorOrganizer({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const [oficina, setOficina] = useState('');
  const [cliente, setCliente] = useState('');
  const [tipos, setTipos] = useState<string[]>(['w2']);
  const [canal, setCanal] = useState('');
  const usoEnviado = useRef(false);

  function usar() {
    if (usoEnviado.current || new URLSearchParams(window.location.search).has('prueba')) return;
    usoEnviado.current = true;
    fetch('/api/interes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
    }).catch(() => {});
  }

  /** Envuelve un setter: cada cambio del preparador cuenta como uso (una vez por carga). */
  const al = (set: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    set(e.target.value);
    usar();
  };

  function marcar(id: string, si: boolean) {
    // Se guarda en el orden de TIPOS para que el organizer no dependa del orden en que se marcan.
    setTipos((prev) => TIPOS.map((x) => x.id).filter((x) => (x === id ? si : prev.includes(x))));
    usar();
  }

  /** Imprimir: marca el organizer elegido con data-imprimir (el CSS de impresión oculta lo demás), imprime y quita la marca. */
  function imprimir(idioma: Lang) {
    usar();
    const pre = document.querySelector<HTMLElement>(`[data-resultado="taxes"] [data-organizer="${idioma}"]`);
    if (!pre) return;
    document.querySelectorAll('[data-imprimir]').forEach((x) => x.removeAttribute('data-imprimir'));
    pre.setAttribute('data-imprimir', '');
    window.addEventListener('afterprint', () => pre.removeAttribute('data-imprimir'), { once: true });
    window.print();
  }

  const datos: Datos = {
    oficina: oficina.trim().slice(0, 80),
    cliente: cliente.trim().slice(0, 80),
    tipos,
    canal: canal.trim().slice(0, 160),
  };
  const hay = tipos.length > 0;
  const textos: Record<Lang, string> | null = hay ? { es: organizer('es', datos), en: organizer('en', datos) } : null;
  const docs = hay ? documentosDe(tipos) : [];
  const orden: Lang[] = lang === 'es' ? ['es', 'en'] : ['en', 'es'];

  function descargar(idioma: Lang) {
    if (!textos) return;
    usar();
    const blob = new Blob([textos[idioma]], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ARCHIVO[idioma];
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <>
      {/* Al imprimir, solo se ve el organizer marcado con data-imprimir. Sin tocar globals.css. */}
      <style>{`@media print{body *{visibility:hidden!important}[data-imprimir],[data-imprimir] *{visibility:visible!important}[data-imprimir]{position:absolute;left:0;top:0;width:100%;border:0!important}}`}</style>
      <form onSubmit={(e) => e.preventDefault()} noValidate className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6" data-herramienta="taxes">
        <label className={lblCls}>
          {t.oficina}
          <input name="oficina" maxLength={80} value={oficina} onChange={al(setOficina)} placeholder={t.oficinaPh} className={inCls} autoComplete="organization" />
        </label>
        <label className={lblCls}>
          {t.cliente}
          <input name="cliente" maxLength={80} value={cliente} onChange={al(setCliente)} placeholder={t.clientePh} className={inCls} autoComplete="off" />
        </label>

        <fieldset className="sm:col-span-2 border-y border-hair py-4">
          <legend className={lblCls}>{t.tipos}</legend>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {TIPOS.map((x) => (
              <label key={x.id} className="flex items-start gap-2.5 text-base leading-[1.45] text-charcoal">
                <input
                  type="checkbox"
                  name="tipo"
                  value={x.id}
                  checked={tipos.includes(x.id)}
                  onChange={(e) => marcar(x.id, e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-azul"
                />
                <span>
                  <span className="block text-base font-medium text-obsidian">{x[lang]}</span>
                  <span className="block text-base leading-[1.5] text-charcoal">{lang === 'es' ? x.ayuda_es : x.ayuda_en}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={`${lblCls} sm:col-span-2`}>
          {t.canal}
          <input name="canal" maxLength={160} value={canal} onChange={al(setCanal)} placeholder={t.canalPh} className={inCls} autoComplete="off" />
        </label>
      </form>

      <div aria-live="polite" className="mt-8" data-resultado="taxes">
        {!textos ? (
          <p role="alert" className="text-base font-semibold text-obsidian">
            {t.ninguno}
          </p>
        ) : (
          <>
            {orden.map((idioma) => (
              <div key={idioma} className="mt-8 first:mt-0">
                <h3 className="text-sub font-semibold text-obsidian">{t.resH[idioma]}</h3>
                <pre
                  lang={idioma}
                  className="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] border-y border-hair py-4 font-sans text-body leading-[1.5] text-obsidian"
                  data-organizer={idioma}
                >
                  {textos[idioma]}
                </pre>
                <p className="mt-3 flex flex-wrap items-center gap-3">
                  <Copiar texto={textos[idioma]} t={t} alUsar={usar} />
                  <button type="button" className="btn-ghost" onClick={() => descargar(idioma)}>
                    {t.descargar}
                  </button>
                  <button type="button" className="btn-ghost" onClick={() => imprimir(idioma)}>
                    {t.imprimir}
                  </button>
                  <a
                    href={ligaWhatsApp(listaCelular(idioma, datos))}
                    target="_blank"
                    rel="noopener"
                    className="liga text-base"
                    data-wa={idioma}
                    onClick={usar}
                  >
                    {t.wa}
                  </a>
                </p>
              </div>
            ))}
            <div className="mt-8">
              <h3 className="text-sub font-semibold text-obsidian">{t.docsH}</h3>
              <ul className="mt-4 divide-y divide-hair border-y border-hair" data-documentos>
                {docs.map((d) => (
                  <li key={d.id} className="py-3.5 text-base leading-[1.55] text-charcoal">
                    <span className="text-obsidian">{d[lang]}</span>{' '}
                    <a href={d.irs} target="_blank" rel="noopener" className="liga">
                      {t.irs}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
        <p className="mt-6 max-w-[72ch] text-base leading-[1.5] text-charcoal">{t.aviso}</p>
        <p className="mt-3 max-w-[72ch] text-body leading-[1.5] text-charcoal">
          {t.agente}
          <a href="#muestra" className="liga">
            {t.agenteLiga} ↓
          </a>
        </p>
      </div>
    </>
  );
}
