'use client';
import { useCallback, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Plus } from 'lucide-react';
import { rfcValido } from '@/lib/datosMxIdentidad';
import { resolve, questions, type Local } from './consultaDenue';
import { MapaMexico } from './MapaMexico';
import s from './ConsultaMexico.module.css';
const states =
  'México (país)|Aguascalientes|Baja California|Baja California Sur|Campeche|Coahuila|Colima|Chiapas|Chihuahua|Ciudad de México|Durango|Guanajuato|Guerrero|Hidalgo|Jalisco|Estado de México|Michoacán|Morelos|Nayarit|Nuevo León|Oaxaca|Puebla|Querétaro|Quintana Roo|San Luis Potosí|Sinaloa|Sonora|Tabasco|Tamaulipas|Tlaxcala|Veracruz|Yucatán|Zacatecas'.split(
    '|',
  );
const norm = (v: string) =>
  v
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f¿?]/g, '')
    .trim()
    .replace(/\s+/g, ' ');
const aliases = new Map<string, number>([
  ['mexico', 0],
  ['nacional', 0],
  ['cdmx', 9],
  ['edomex', 15],
] as const);
function stateIndex(value: string) {
  const place = norm(value).replace(/^(?:cuantos )?establecimientos (?:hay )?en (?:el )?/, '');
  return aliases.get(place) ?? states.map(norm).indexOf(place);
}
const fmt = (n: number) => n.toLocaleString('es-MX');
type Counts = { totals: number[][]; url: string; cortes: string[] };
type Sources = { found: boolean; links: { source: string; url: string; date: string }[]; cut: string };
type Answer = Counts | Sources;
function Result({
  data,
  index,
  select,
  code,
}: {
  data: Answer;
  index: number;
  select: (i: number) => void;
  code: string;
}) {
  if ('totals' in data) {
    const b = data.totals[index][1];
    return (
      <>
        <select
          aria-label="Filtrar por entidad"
          value={index}
          onChange={(e) => select(Number(e.target.value))}
        >
          {states.map((name, k) => (
            <option key={name} value={k}>
              {name}
            </option>
          ))}
        </select>
        <strong>{fmt(b)} establecimientos</strong>
        <div>
          {new Date(data.cortes[1] + 'T00:00:00Z').toLocaleDateString('es-MX', {
            dateStyle: 'long',
            timeZone: 'UTC',
          })}
        </div>
        <a href={data.url} target="_blank" rel="noopener noreferrer">
          Fuente: INEGI · DENUE
        </a>{' '}
        ·{' '}
        <a href="https://omona-denue.victor-3aa.workers.dev/" target="_blank" rel="noopener noreferrer">
          Ver desglose y filtros
        </a>
        <p>Cada local cuenta por separado. No incluye servicios educativos.</p>
      </>
    );
  }
  if (!data.found)
    return (
      <>
        Sin coincidencias en Datos MX para {code} al {data.cut}. Esto no prueba que la empresa no exista.
      </>
    );
  return (
    <>
      <b>Fuentes con registros para {code}</b>
      {data.links.length ? (
        data.links.map(({ url, date, source }) => (
          <div key={url + date}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {source}
              {' · '}
              {new URL(url).pathname.includes('contribuyentes_publicados')
                ? 'Contribuyentes publicados · '
                : ''}
              {date}
            </a>
          </div>
        ))
      ) : (
        <p>No hay enlaces verificables para mostrar.</p>
      )}
      <p>Selección de fuentes con fecha de corte. No acredita vigencia ni cumplimiento.</p>
    </>
  );
}
export function ConsultaMexico() {
  const [text, setText] = useState(''),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false),
    [data, setData] = useState<Answer>(),
    [index, setIndex] = useState(0),
    [open, setOpen] = useState(false);
  const [local, setLocal] = useState<Local>();
  const [request, signal] = useState(0);
  const current = useRef<AbortController | undefined>(undefined);
  const field = useRef<HTMLInputElement>(null);
  const focusAnswer = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    node.focus({ preventScroll: true });
    if (window.scrollY > 0 || node.getBoundingClientRect().bottom + 100 > innerHeight)
      node.closest('#consulta-mx')?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, []);
  function reset() {
    current.current?.abort();
    current.current = undefined;
    setLocal(undefined);
    setData(undefined);
    setBusy(false);
    setError('');
    setOpen(false);
  }
  async function run(value: string) {
    reset();
    signal((v) => v + 1);
    setText(value);
    if (!value.trim()) {
      setError('Escribe una pregunta o elige un ejemplo.');
      return;
    }
    const answerLocal = resolve(value, states);
    if (typeof answerLocal === 'string') {
      setError(answerLocal);
      return;
    }
    if (answerLocal) {
      setIndex(answerLocal.target);
      setLocal(answerLocal);
      field.current?.blur();
      return;
    }
    const i = stateIndex(value);
    if (i < 0 && process.env.NEXT_PUBLIC_READ_ONLY === '1') {
      setError('Elige un estado o prueba una pregunta de ejemplo. No incluyas datos personales.');
      return;
    }
    const code = value
      .trim()
      .toUpperCase()
      .replace(/^RFC\s+/, '');
    if (i < 0 && !rfcValido(code)) {
      setError(
        'Escribe un estado, México o un RFC válido de empresa de 12 caracteres. No incluyas datos personales.',
      );
      return;
    }
    setIndex(i);
    field.current?.blur();
    const controller = new AbortController();
    current.current = controller;
    setBusy(true);
    const timer = setTimeout(() => controller.abort(), 14000);
    try {
      const res = await fetch('/api/query-mx?id=' + encodeURIComponent(i >= 0 ? 'denue' : code), {
        signal: controller.signal,
        credentials: 'omit',
        cache: 'no-store',
      });
      if (!res.ok) throw Error();
      const answer = await res.json();
      if (current.current === controller) setData(answer);
    } catch {
      if (current.current === controller) setError('No pudimos cargar los datos. Vuelve a intentarlo.');
    } finally {
      clearTimeout(timer);
      if (current.current === controller) setBusy(false);
    }
  }
  return (
    <section
      id="consulta-mx"
      className={`${s.root} ph-no-capture`}
      aria-labelledby="consulta-titulo"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          reset();
          setText('');
          setOpen(false);
          field.current?.focus();
        }
      }}
    >
      <div className={s.center}>
        <div role="heading" aria-level={2} id="consulta-titulo">
          <span aria-hidden="true" className={s.kicker}>Datos MX</span>
          Mira cuántos negocios hay <em>en cada estado</em>
        </div>
        <h2 id="alcance-mx">Compara los estados por giro y por tamaño de negocio, para decidir en cuál ofrecer lo tuyo.</h2>
        <MapaMexico
          names={states}
          request={request}
          target={local?.targets ?? (busy || (data && 'totals' in data) ? [index] : [])}
          answered={!!data || !!local}
        />
        <div className={s.controls}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void run(text);
            }}
            autoComplete="off"
          >
            <button
              type="button"
              aria-label="Elige un estado"
              aria-expanded={open}
              aria-controls="entidades-mx"
              onClick={() => setOpen(!open)}
            >
              <Plus aria-hidden="true" />
            </button>
            <input
              ref={field}
              className="ph-no-capture"
              aria-describedby="alcance-mx"
              aria-label={process.env.NEXT_PUBLIC_READ_ONLY === '1' ? 'Pregunta sobre establecimientos' : 'Pregunta sobre establecimientos o RFC de empresa'}
              placeholder="Escribe tu pregunta"
              enterKeyHint="search"
              maxLength={111}
              spellCheck={false}
              autoCapitalize="off"
              value={text}
              onChange={(e) => {
                reset();
                setText(e.target.value);
              }}
            />
            <button type="submit" aria-label="Ver respuesta">
              <ArrowUp aria-hidden="true" />
            </button>
          </form>
          <div id="entidades-mx" hidden={!open}>
            <select aria-label="Consultar entidad" value="" onChange={(e) => void run(e.target.value)}>
              <option value="" disabled>
                Elige un estado
              </option>
              {states.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </div>
          {!local && !data && (
            <>
              <div>Pica un ejemplo para empezar · Aquí solo hay estados; los municipios están en otro mapa.</div>
              <div className={s.examples} role="group" aria-label="Preguntas de ejemplo">
                {questions.map((q, k) => (
                  <button
                    key={q}
                    aria-label={q}
                    data-ejemplo
                    type="button"
                    data-pregunta={q}
                    onClick={() => void run(q)}
                  >
                    <ArrowUpRight aria-hidden="true" />
                    <span className={s.short}>
                      {
                        [
                          '',
                          'Mayor aumento en manufactura',
                          'Jalisco vs. Guanajuato',
                          'Cambio en Guanajuato',
                        ][k]
                      }
                    </span>
                    <span className={s.full}>
                      {q}
                      {q.includes('Guanajuato de mayo') && <b> Ver comparación</b>}
                    </span>
                  </button>
                ))}
              </div>
              <div>INEGI · DENUE · Mayo y noviembre de 2026</div>
            </>
          )}
          {error && <div role="alert">{error}</div>}
          <div role="status" aria-live="polite" aria-atomic="true">
            {busy ? (
              'Buscando la respuesta…'
            ) : local ? (
              <div data-resultado key={request} ref={focusAnswer} tabIndex={-1} className={s.result}>
                <strong>{local.title}</strong>
                <div>{local.scope}</div>
                <div>{local.detail}</div>
                <a
                  title="Instituto Nacional de Estadística y Geografía · Directorio Estadístico Nacional de Unidades Económicas"
                  href="https://www.inegi.org.mx/app/mapa/denue/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Fuente: INEGI · DENUE
                </a>{' '}
                · Sin servicios educativos. {local.note}
              </div>
            ) : data ? (
              <div data-resultado key={request} ref={focusAnswer} tabIndex={-1} className={s.result}>
                <Result
                  data={data}
                  index={index}
                  select={(i) => {
                    setIndex(i);
                    setText(states[i]);
                  }}
                  code={text
                    .trim()
                    .toUpperCase()
                    .replace(/^RFC\s+/, '')}
                />
              </div>
            ) : null}
          </div>
          {(local || data || error) && (
            <button
              type="button"
              className={s.back}
              onClick={() => {
                reset();
                setText('');
                field.current?.focus();
              }}
            >
              ← Volver al mapa
            </button>
          )}
        </div>
      </div>
      <div className={s.more}>
        {process.env.NEXT_PUBLIC_READ_ONLY === '1' && <a href="#empresas">Volver al buscador</a>}
        <a href="/datos/mapa">Abrir el mapa por municipio</a>
        <a href="/#heroe">Conoce Omona</a>
      </div>
    </section>
  );
}
