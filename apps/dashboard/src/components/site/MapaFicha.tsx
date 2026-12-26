import { TEMAS, type Marco, type Municipio, type Tema, type TemaId } from '@/lib/mapaMunicipal';
import { SEQUIA, alDia, mayus, num, tasa, voz } from '@/lib/mapaCifras';
import s from './MapaMunicipal.module.css';

const signo = (n: number) => `${num(Math.abs(n))} ${n >= 0 ? 'más' : 'menos'}`;
const y = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} y ${xs[xs.length - 1]}` : xs[0]);
/** Menos de un millón se escribe completo: «0.0 millones» no dice nada. */
const dolares = (n: number) => (n >= 1 ? <><b>{num(n, 1)}</b> millones de dólares</> : <><b>{num(Math.round(n * 1e6))}</b> {Math.round(n * 1e6) === 1 ? 'dólar' : 'dólares'}</>);

/** Por qué falta un dato: lo que se sabe del municipio, luego del estado y, si no, lo general. */
function SinDato({ t, m, d }: { t: TemaId; m: Municipio; d: Marco }) {
  const por = m.nd?.[t] ?? d.notas?.[t] ?? (m.de && `Se separó de ${y(m.de)} y puede que la fuente todavía los cuente juntos.`);
  return <><p className={s.cifra}><b>Sin dato</b></p><p>{por ?? `La fuente no trae registros de est${voz(d.ent).uno === 'alcaldía' ? 'a alcaldía' : 'e municipio'} en ese periodo.`} No quiere decir que sea cero.</p></>;
}

/** Lo que dice cada tema de un municipio. */
function Hechos({ t, m, d }: { t: TemaId; m: Municipio; d: Marco }) {
  const e = d.estado, estado = <>{voz(d.ent).todo}: </>;
  if (t === 'neg' && m.neg && e.neg) return (
    <>
      <p className={s.cifra}><b>{num(m.neg.n)}</b> {m.neg.n === 1 ? 'negocio o local' : 'negocios y otros locales'}</p>
      <p>{mayus(tasa(m.neg, 1))} por cada mil habitantes. {estado}{num(e.neg.v, 1)}.</p>
      <p>Lo que más hay:</p>
      <ol className={s.giros}>{m.neg.giros.map(([g, n]) => <li key={g}><span>{g}</span> <b>{num(n)}</b></li>)}</ol>
    </>
  );
  if (t === 'emp' && m.emp && e.emp) return (
    <>
      <p className={s.cifra}><b>{num(m.emp.n)}</b> {m.emp.n === 1 ? 'empleo registrado' : 'empleos registrados'} en el IMSS</p>
      <p>{m.emp.antes === null ? 'No hay dato de noviembre de 2025 para comparar.' : `${m.emp.n === m.emp.antes ? 'Los mismos' : signo(m.emp.n - m.emp.antes)} que en noviembre de 2025.`} Son {tasa(m.emp, 1)} por cada 100 habitantes. {estado}{num(e.emp.v, 1)}.</p>
      {m.emp.sal === null || e.emp.sal === null ? <p>El salario no se muestra porque hay muy pocos empleos.</p> : <p>Salario promedio registrado: ${num(m.emp.sal)} al día. {estado}${num(e.emp.sal)}.</p>}
    </>
  );
  if (t === 'eco' && m.eco && e.eco) return (
    <>
      <p className={s.cifra}><b>{num(m.eco.n)}</b> {m.eco.n === 1 ? 'persona trabajaba' : 'personas trabajaban'} en negocios {voz(d.ent).uno === 'alcaldía' ? 'de la alcaldía' : 'del municipio'} en 2023</p>
      <p>{mayus(tasa(m.eco, 1))} por cada 100 habitantes. {estado}{num(e.eco.v, 1)}.</p>
      {m.eco.sec && m.eco.secn ? <p>Donde más gente trabajaba: {m.eco.sec}, con {num(m.eco.secn)}.</p> : <p>El INEGI reserva parte del detalle y no se puede saber qué actividad ocupa a más gente.</p>}
    </>
  );
  if (t === 'rem' && m.rem && e.rem) return (
    <>
      <p className={s.cifra}>{dolares(m.rem.n)} en 12 meses</p>
      <p>{mayus(tasa(m.rem))} {m.rem.v === 1 || (m.rem.v === 0 && m.rem.n > 0) ? 'dólar' : 'dólares'} por habitante. {estado}{num(e.rem.v)}.</p>
      {m.rem.antes > 0 && <p>{num(Math.abs((m.rem.n / m.rem.antes - 1) * 100), 1)} % {m.rem.n >= m.rem.antes ? 'más' : 'menos'} que en los 12 meses anteriores.</p>}
    </>
  );
  if (t === 'pbz' && m.pbz && e.pbz) return (
    <>
      <p className={s.cifra}><b>{num(m.pbz.v, 1)} %</b> de la población estaba en pobreza en 2020</p>
      <p>{num(m.pbz.n)} personas. {estado}{num(e.pbz.v, 1)} %. En pobreza extrema, {num(m.pbz.ext, 1)} %.</p>
      {m.pbz.a15 !== null && m.pbz.a10 !== null && <p>En 2015 era {num(m.pbz.a15, 1)} % y en 2010, {num(m.pbz.a10, 1)} %.</p>}
    </>
  );
  if (t === 'seq' && m.seq) return (
    <>
      <p className={s.cifra}><b>{SEQUIA[m.seq.v + 1]}</b></p>
      <p>{m.seq.d1 === 0 ? 'Ninguno' : num(m.seq.d1)} de los 24 reportes de los últimos 12 meses marcó sequía aquí.</p>
      <p>{estado}{num(e.seq.sin)} {voz(d.ent).varios} sin sequía, {num(e.seq.d0)} con el aviso de anormalmente seco y {e.seq.d1 === 0 ? 'ningun' + (voz(d.ent).uno === 'alcaldía' ? 'a' : 'o') : num(e.seq.d1)} con sequía.</p>
    </>
  );
  if (t === 'fed' && m.fed && e.fed) return (
    <>
      <p className={s.cifra}><b>${num(m.fed.n, 1)}</b> millones de pesos en 2025</p>
      <p>${num(m.fed.v)} por habitante. {estado}${num(e.fed.v)}.</p>
      <p>${num(m.fed.obra, 1)} millones para obra básica, como agua y drenaje (FAISMUN), y ${num(m.fed.fort, 1)} millones para gastos del municipio, como seguridad (FORTAMUN).</p>
    </>
  );
  if (t === 'viv' && m.viv && e.viv) return (
    <>
      <p className={s.cifra}><b>{num(m.viv.n)}</b> {m.viv.n === 1 ? 'crédito o apoyo' : 'créditos y apoyos'} de vivienda en 2025</p>
      <p>{mayus(tasa(m.viv, 1))} por cada 10 mil habitantes. {estado}{num(e.viv.v, 1)}.</p>
      <p>Vivienda nueva: {num(m.viv.nueva)}. Usada: {num(m.viv.usada)}. Mejoras: {num(m.viv.mejora)}. Otros: {num(m.viv.otros)}.</p>
    </>
  );
  return <SinDato t={t} m={m} d={d} />;
}

/** Lo que la fuente reporta sin decir de qué municipio es. */
function Aparte({ t, d }: { t: TemaId; d: Marco }) {
  if (t === 'emp' && d.imssSuelto.length > 0) return <> El IMSS reporta aparte {y(d.imssSuelto.map(([n, v]) => `${n} (${num(v)} ${v === 1 ? 'empleo' : 'empleos'})`))}; no lo sumamos a ningún municipio, solo al total del estado.</>;
  if (t === 'viv' && d.vivSuelto) return <> {num(d.vivSuelto)} {d.vivSuelto === 1 ? 'registro trae' : 'registros traen'} una clave que no existe; cuenta solo en el total del estado.</>;
  return null;
}

export function Bloque({ t, m, d, activo, ver }: { t: Tema; m: Municipio; d: Marco; activo: boolean; /** Sin él, la ficha solo trae el tema del mapa y no hay a cuál cambiar. */ ver?: (t: TemaId) => void }) {
  const T = ver ? 'h3' : 'h5';
  return (
    <section className={s.tema} data-tema-ficha={t.id} data-activo={activo || undefined} aria-labelledby={`t-${t.id}`}>
      <div className={s.rotulo}>
        <T id={`t-${t.id}`}>{t.nombre}</T>
        {ver && <button type="button" onClick={() => ver(t.id)} disabled={activo}>{activo ? 'En el mapa' : 'Ver en el mapa'}</button>}
      </div>
      <Hechos t={t.id} m={m} d={d} />
      {m[t.id] && 'j' in m[t.id]! && m.fam && <p>La cifra por habitante junta a {y([m.n, ...m.fam])}: se separaron, y el censo o la fuente todavía los cuenta juntos.</p>}
      {t.aviso && m[t.id] && <p>{voz(d.ent).uno === 'alcaldía' ? t.aviso.replace('el municipio', 'la alcaldía') : t.aviso}</p>}
      <p className={s.fuente}>
        <b>{alDia(t.periodo)}</b> · <a href={t.url} target="_blank" rel="noopener noreferrer nofollow">{t.institucion}: ver la fuente</a>
      </p>
      <details className={s.nota}><summary>Cómo leerlo</summary><p>{t.nota}<Aparte t={t.id} d={d} /></p></details>
    </section>
  );
}

/** Habitantes y, si hace falta, por qué no los hay o cómo se llama de verdad. */
export const Habitantes = ({ m }: { m: Municipio }) => (
  <p>
    {m.pob === null
      ? `Se separó de ${y(m.de ?? [])} después del Censo de 2020, así que todavía no tiene población propia.`
      : `${num(m.pob)} habitantes en el Censo de 2020. Con esa población calculamos las cifras por habitante.`}
    {m.of && ` Nombre oficial: ${m.of}.`}
  </p>
);
export const Temas = ({ m, d, tema, ver }: { m: Municipio; d: Marco; tema: TemaId; ver?: (t: TemaId) => void }) => (
  <>{TEMAS.filter((x) => ver || x.id === tema).map((x) => <Bloque key={x.id} t={x} m={m} d={d} activo={x.id === tema} ver={ver} />)}</>
);
