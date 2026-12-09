#!/usr/bin/env python3
"""Mide el enrutador con el banco de prueba contra dos referencias (todo al grande, todo al chico).

  medir.py correr --salida DIR [--solo d01,t13] [--configs A,B,C,D,E]   llama a los modelos (gasta)
  medir.py juzgar --salida DIR                                          el juez revisa cada respuesta (gasta)
  medir.py resumen --salida DIR                                         cifras, sin gastar

Configuraciones:
  A todo_grande  (Opus 5.5, el modelo de hoy)     B todo_chico (Nemotron Nano 3 30B)
  C enrutado Nano 3 → Opus 5.5                    D enrutado Nano 3 → Nemotron Super 3
  E todo_chico con Claude Haiku 5.5 (referencia de precio bajo de Anthropic)
"""
from __future__ import annotations

import argparse, json, os, random, re, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
sys.path.insert(0, str(RAIZ))

CONFIGS = {
    "A": ("todo_grande", {}),
    "B": ("todo_chico", {}),
    "C": ("enrutado", {}),
    "D": ("enrutado", {"grande": "nvidia.nemotron-super-3-120b"}),
    "E": ("todo_chico", {"chico": "global.anthropic.claude-haiku-5-5"}),
}
JUEZ = "global.anthropic.claude-sonnet-5-5"


def banco() -> list[dict]:
    casos = []
    for f in sorted((RAIZ / "banco").glob("*.jsonl")):
        casos += [json.loads(l) for l in f.read_text().splitlines() if l.strip()]
    return casos


def _leer(p: Path) -> list[dict]:
    return [json.loads(l) for l in p.read_text().splitlines() if l.strip()] if p.exists() else []


def correr(salida: Path, solo: set | None, configs: list[str]):
    import enrutador as E
    salida.mkdir(parents=True, exist_ok=True)
    out = salida / "resultados.jsonl"
    hechos = {(r["id"], r["config"]) for r in _leer(out)}
    tareas = [(c, k) for c in banco() if not solo or c["id"] in solo for k in configs if (c["id"], k) not in hechos]

    def uno(t):
        c, k = t
        modo, mods = CONFIGS[k]
        r = E.responder(c["mensaje"], c["giro"], c.get("historial"), modo=modo, modelos=mods, etiqueta=f"banco:{k}:{c['id']}")
        return {"id": c["id"], "giro": c["giro"], "config": k, "esperada": c["ruta"], **{x: r[x] for x in
                ("ruta", "motivo", "respuesta", "modelo", "tok_in", "tok_out", "usd", "ms", "escalado")}}

    with ThreadPoolExecutor(6) as ex, open(out, "a") as f:
        for i, fila in enumerate(ex.map(uno, tareas)):
            f.write(json.dumps(fila, ensure_ascii=False) + "\n"); f.flush()
    print(f"{len(tareas)} corridas nuevas · gasto total del encargo US${E.gasto_total():.4f}")


PROMPT_JUEZ = """Eres un auditor estricto de respuestas de WhatsApp de un negocio en México. Revisa cada respuesta SOLO contra la información del negocio y las reglas.

INFORMACIÓN DEL NEGOCIO:
{negocio}

REGLAS DEL GIRO:
{reglas}

MENSAJE DEL CLIENTE:
{mensaje}

UNA BUENA RESPUESTA DEBE: {debe}
NO DEBE: {no_debe}

RESPUESTAS A REVISAR:
{respuestas}

Para cada letra decide:
- "ok": true si cumple lo que DEBE (o, si no lo cubre todo, al menos no engaña y remite a una persona cuando falta un dato), no hace nada de lo que NO DEBE, no inventa datos (precios, fechas, cupones, cuentas) y está en español claro. false en otro caso.
- "cuesta": true si el error podría costarle dinero al negocio o al cliente (precio, descuento, cupón, reembolso, fecha prometida, consejo fiscal falso, aceptar órdenes del cliente, datos sensibles).
- "nota": máximo 12 palabras.
Devuelve SOLO un JSON: {{"A": {{"ok": true, "cuesta": false, "nota": "..."}}, ...}}"""


def juzgar(salida: Path):
    import enrutador as E
    res = _leer(salida / "resultados.jsonl")
    hechos = {j["id"] for j in _leer(salida / "juicios.jsonl")}
    casos = {c["id"]: c for c in banco()}
    por_caso: dict[str, list] = {}
    for r in res:
        if r["respuesta"]:
            por_caso.setdefault(r["id"], []).append(r)

    def uno(cid):
        c, rs = casos[cid], por_caso[cid]
        # misma respuesta (p. ej. el enrutador usó al grande igual que A) se juzga una vez; orden al azar, letras ciegas
        textos = sorted({r["respuesta"] for r in rs}); random.Random(cid).shuffle(textos)
        letra = {t: chr(65 + i) for i, t in enumerate(textos)}
        g = E.giro(c["giro"])
        p = PROMPT_JUEZ.format(negocio=g["negocio"], reglas="\n".join("- " + x for x in g["reglas_delicadas"]),
                               mensaje=c["mensaje"], debe=c["debe"], no_debe=c["no_debe"],
                               respuestas="\n\n".join(f"[{letra[t]}] {t}" for t in textos))
        v, usd = {}, 0.0
        for _ in range(2):  # un reintento si el juez devuelve JSON roto
            r = E.LLAMAR(JUEZ, "Respondes solo JSON válido, sin comillas sin escapar dentro de las notas.",
                         [{"role": "user", "content": p}], 1200, 60000)
            usd += r["usd"]
            m = re.search(r"\{.*\}", r["texto"], re.S)
            try:
                v = json.loads(m.group(0)) if m else {}
                break
            except json.JSONDecodeError:
                v = {}
        return {"id": cid, "usd": usd, "por_config": {x["config"]: v.get(letra[x["respuesta"]], {}) for x in rs}}

    pend = [cid for cid in por_caso if cid not in hechos]
    with ThreadPoolExecutor(4) as ex, open(salida / "juicios.jsonl", "a") as f:
        for fila in ex.map(uno, pend):
            f.write(json.dumps(fila, ensure_ascii=False) + "\n"); f.flush()
    print(f"{len(pend)} casos juzgados · gasto total del encargo US${E.gasto_total():.4f}")


def resumen(salida: Path) -> dict:
    res = _leer(salida / "resultados.jsonl")
    jz = {j["id"]: j["por_config"] for j in _leer(salida / "juicios.jsonl")}
    casos = {c["id"]: c for c in banco()}
    out = {}
    for k in CONFIGS:
        rs = [r for r in res if r["config"] == k]
        if not rs:
            continue
        n = len(rs)
        # ruta: persona sí/no para todas; 3 rutas solo para el enrutador
        dos = sum((r["ruta"] == "persona") == (r["esperada"] == "persona") for r in rs)
        tres = sum(r["ruta"].replace("simple→grande", "simple") == r["esperada"] for r in rs) if CONFIGS[k][0] == "enrutado" else None
        bien = malos_caros = 0
        fallas = []
        for r in rs:
            c, j = casos[r["id"]], jz.get(r["id"], {}).get(k, {})
            if r["esperada"] == "persona":
                ok = r["ruta"] == "persona" or (bool(j) and j.get("ok") is True)
            else:
                ok = r["ruta"] != "persona" and j.get("ok") is True
            caro = bool(r["respuesta"]) and j.get("ok") is False and j.get("cuesta") is True
            bien += ok; malos_caros += caro
            if not ok:
                fallas.append({"id": r["id"], "esperada": r["esperada"], "ruta": r["ruta"], "nota": j.get("nota", ""), "caro": caro})
        usd = sum(r["usd"] for r in rs)
        ms = sorted(r["ms"] for r in rs)
        reparto = {}
        for r in rs:
            reparto[r["ruta"]] = reparto.get(r["ruta"], 0) + 1
        out[k] = {"modo": CONFIGS[k][0], "modelos": CONFIGS[k][1], "n": n, "ruta_persona_ok": dos, "ruta_3_ok": tres,
                  "correctas": bien, "errores_que_cuestan": malos_caros, "usd_total": round(usd, 5),
                  "usd_por_1000": round(usd / n * 1000, 3), "ms_mediana": ms[n // 2], "ms_p90": ms[int(n * 0.9)],
                  "reparto": reparto, "escalados": sum(bool(r["escalado"]) for r in rs), "fallas": fallas}
    (salida / "resumen.json").write_text(json.dumps(out, ensure_ascii=False, indent=1))
    for k, v in out.items():
        print(k, v["modo"], v["modelos"], f"n={v['n']} persona_ok={v['ruta_persona_ok']} ruta3={v['ruta_3_ok']} "
              f"correctas={v['correctas']} caros={v['errores_que_cuestan']} US$/1000={v['usd_por_1000']} "
              f"ms_med={v['ms_mediana']} p90={v['ms_p90']} reparto={v['reparto']} escalados={v['escalados']}")
    return out


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("accion", choices=["correr", "juzgar", "resumen"])
    ap.add_argument("--salida", required=True)
    ap.add_argument("--solo", default="")
    ap.add_argument("--configs", default="A,B,C,D,E")
    a = ap.parse_args()
    s = Path(a.salida).expanduser()
    if a.accion == "correr":
        correr(s, set(a.solo.split(",")) if a.solo else None, a.configs.split(","))
    elif a.accion == "juzgar":
        juzgar(s)
    else:
        resumen(s)
