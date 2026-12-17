"use client";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
} from "react";
import { PanelFiltros, Inicial } from "./DatosBuscadorPartes";
import {
  VACIO,
  facetas,
  filtrar,
  ordenar,
  type Empresa,
  type Orden,
  type Filtros,
} from "@/lib/datosMxModelo";
import { rfcValido, excluido } from "@/lib/datosMxIdentidad";
import st from "./MesaEmpresas.module.css";
export type Muestra = {
  nombre: string;
  rfc: string;
  estado: string;
  padron: string;
  folio: string;
  fecha: string;
  corte: string;
};
const normal = (v: string) =>
  v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
const columnas = [
  ["nombre", "Empresa"],
  ["rfc", "RFC"],
  ["estado", "Estado"],
  ["situacion", "Padrón"],
] as const;
const ruta = (rfc: string) => "/#muestra-" + encodeURIComponent(rfc);
function Ficha({ e, volver }: { e: Muestra; volver: () => void }) {
  const panel = useRef<HTMLDialogElement>(null);
  const [rol, cambiar] = useState("Compras");
  useEffect(() => {
    const p = panel.current!;
    p.showModal();
    return () => p.close();
  }, []);
  return (
    <dialog
      className={st.panel}
      ref={panel}
      aria-labelledby="razon"
      onCancel={(ev) => {
        ev.preventDefault();
        volver();
      }}
    >
      <button onClick={volver}>← Volver a la tabla</button>
      <h2 id="razon">{e.nombre}</h2>
      <code>{e.rfc}</code>
      <p>
        Figura en el padrón de {e.padron.toLowerCase()} del municipio de Puebla.
        Estado indicado: {e.estado}.
      </p>
      <p>
        Registro {e.folio} · Inicio: <time>{e.fecha}</time>
      </p>
      <p>
        <a
          href="https://datos.pueblacapital.gob.mx/"
          rel="noreferrer"
          target="_blank"
        >
          H. Ayuntamiento de Puebla ↗
        </a>
        <br />
        Padrón de {e.padron} · Consulta: {e.corte} · Libre Uso MX.
      </p>
      <p>
        El registro no acredita contratos, vigencia actual ni intención de
        compra.
      </p>
      <details>
        <summary>Ejemplo · Preparar reunión</summary>
        <ol>
          <li>
            <b>Antes de la reunión</b>
            <p>
              Confirma si el registro {e.folio} se renovó y qué documentos pide
              ahora el municipio.
            </p>
          </li>
          <li>
            <b>Organizar seguimiento</b>
            <label>
              <input type="checkbox" /> Confirmar requisitos con Compras
            </label>
            <label>
              <input type="checkbox" /> Acordar fecha de revisión con
              Operaciones
            </label>
          </li>
          <li>
            <label>
              <b>Borrador para</b>{" "}
              <select value={rol} onChange={(ev) => cambiar(ev.target.value)}>
                <option>Compras</option>
                <option>Operaciones</option>
              </select>
            </label>
            <blockquote>
              {rol === "Compras"
                ? `¿Qué documentos necesita actualizar ${e.nombre} para el padrón de ${e.padron.toLowerCase()} de Puebla? ¿Revisamos juntos los pendientes?`
                : `Para revisar el registro ${e.folio} de ${e.nombre}, ¿quién reúne los documentos y qué fecha nos funciona para revisarlos?`}
            </blockquote>
          </li>
        </ol>
        Solo es un ejemplo. No se guarda, agenda ni envía nada.
      </details>
    </dialog>
  );
}
import { ActivacionComercial } from './ActivacionComercial';
// Rutas de la vista estática. Solo guarda en el historial destinos de la selección pública.
export function MesaEmpresas({
  muestra,
  children,
}: {
  muestra: Muestra[];
  children: ReactNode;
}) {
  const [path, setPath] = useState("/");
  const [q, setQ] = useState("");
  const [f, setF] = useState<Filtros>(VACIO);
  const [orden, setOrden] = useState<Orden>({ col: "nombre", dir: "asc" });
  const [mostrar, setMostrar] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const anterior = useRef<HTMLElement | null>(null);
  const seleccion = muestra.filter(
    (x) => rfcValido(x.rfc) && !excluido(x.nombre),
  );
  const ficha = seleccion.find((x) => ruta(x.rfc) === path);
  const mesa = path !== "/";
  useEffect(() => {
    const sync = () => setPath(location.hash === '#muestra' || muestra.some(x => ruta(x.rfc) === '/' + location.hash) ? '/' + location.hash : '/');
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener('hashchange', sync);
    return () => { window.removeEventListener('hashchange', sync); window.removeEventListener('popstate', sync); };
  }, [muestra]);
  useEffect(() => {
    if (mesa) {
      window.scrollTo(0, 0);
      titulo.current?.focus({ preventScroll: true });
    } else anterior.current?.focus();
  }, [mesa]);
  function ir(destino: string) {
    history.pushState({ desde: path }, "", destino);
    setPath(destino);
  }
  function volver() {
    const to = ficha ? "/#muestra" : "/";
    if (history.state?.desde === to) history.back();
    else {
      history.replaceState(null, "", to);
      setPath(to);
    }
  }
  function click(ev: MouseEvent) {
    const link = (ev.target as HTMLElement).closest("a");
    if (
      !link ||
      ev.ctrlKey ||
      ev.metaKey ||
      ev.shiftKey ||
      ev.altKey ||
      link.origin !== location.origin
    )
      return;
    if (
      (link.pathname + link.hash) === "/#muestra" ||
      seleccion.some((x) => ruta(x.rfc) === (link.pathname + link.hash))
    ) {
      ev.preventDefault();
      if (!mesa) anterior.current = link;
      ir((link.pathname + link.hash));
    }
  }
  const todas: Empresa[] = seleccion
    .filter((e) => normal(e.nombre + " " + e.rfc).includes(normal(q)))
    .map((e) => ({
      ...e,
      id: e.rfc,
      situaciones: [e.padron],
      temas: [],
      fuentes: [],
      anios: [],
      registros: 1,
      detalle: [],
    }));
  const fac = facetas(todas, f);
  const lista = ordenar(filtrar(todas, f), orden);
  function alternar(k: keyof Filtros, v: string) {
    setF({
      ...f,
      [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v],
    });
  }
  const limpiar = () => {
    setF(VACIO);
    setQ("");
  };
  return (
    <div onClick={click} className="ph-no-capture">
      <div hidden={mesa}>{children}
        <ActivacionComercial explorar={() => {
          anterior.current = document.activeElement as HTMLElement;
          ir('/#muestra');
        }} />
      </div>
      <div
        hidden={!mesa}
        className={st.mesa}
        onKeyDown={(ev) => {
          if (ev.key === "Escape" && !ficha) setMostrar(false);
        }}
      >
        <button onClick={volver}>← Volver al mapa</button>
        <h1 ref={titulo} tabIndex={-1}>
          Búsqueda de empresas
        </h1>
        <p>
          El DENUE cuenta establecimientos, no da sus nombres. Esta muestra
          independiente reúne {seleccion.length} empresas de los padrones del
          Ayuntamiento de Puebla.
        </p>
        <div className={st.bar}>
          <input
            type="search"
            aria-label="Nombre o RFC de empresa"
            autoComplete="off"
            spellCheck={false}
            maxLength={80}
            placeholder="Nombre o RFC de empresa"
            value={q}
            onChange={(ev) => setQ(ev.target.value)}
          />
          <button onClick={limpiar}>Limpiar</button>
        </div>
        <div className={st.tabs}>
          <strong>Empresas</strong>
          <span role="status">
            {lista.length} de {seleccion.length} · Muestra
          </span>
          <button
            className={st.mobile}
            aria-expanded={mostrar}
            onClick={() => setMostrar(!mostrar)}
          >
            Filtros ({f.estado.length + f.situacion.length})
          </button>
        </div>
        <div className={st.grid}>
          <aside data-visible={mostrar}>
            <PanelFiltros
              lang="es"
              f={f}
              metas={{}}
              alternar={alternar}
              limpiar={() => setF(VACIO)}
              facetas={fac}
            />
            <button className={st.mobile} onClick={() => setMostrar(false)}>
              Ver resultados
            </button>
          </aside>
          <div>
            <table aria-label="Empresas de la muestra">
              <thead>
                <tr>
                  {columnas.map(([key, label]) => (
                    <th
                      scope="col"
                      key={key}
                      aria-sort={
                        orden.col !== key
                          ? "none"
                          : orden.dir === "asc"
                            ? "ascending"
                            : "descending"
                      }
                    >
                      <button
                        onClick={() =>
                          setOrden({
                            col: key,
                            dir:
                              orden.col === key && orden.dir === "asc"
                                ? "desc"
                                : "asc",
                          })
                        }
                      >
                        {label}{" "}
                        <span aria-hidden>
                          {orden.col !== key
                            ? "↕"
                            : orden.dir === "asc"
                              ? "↑"
                              : "↓"}
                        </span>
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {lista.map((e) => (
                  <tr key={e.id} data-empresa={e.id}>
                    <th scope="row">
                      <a href={ruta(e.id)}>
                        <Inicial n={e.nombre} />
                        {e.nombre}
                      </a>
                    </th>
                    <td>
                      <code>{e.id}</code>
                    </td>
                    <td>{e.estado}</td>
                    <td>{e.situaciones[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!lista.length && (
              <p>
                Sin coincidencias en esta muestra.{" "}
                <button onClick={limpiar}>Quitar búsqueda y filtros</button>
              </p>
            )}
            <p>
              Fuente: H. Ayuntamiento de Puebla · Consulta: {muestra[0]?.corte}{" "}
              · Libre Uso MX. Un registro por RFC. Sin contactos ni personas
              físicas.
            </p>
          </div>
        </div>
        {ficha && <Ficha e={ficha} volver={volver} />}
      </div>
    </div>
  );
}
