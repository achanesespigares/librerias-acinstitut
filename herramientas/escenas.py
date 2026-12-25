"""Convierte lo que pide un capítulo en escenas para widgets/rejilla.mjs. Los números los calcula NumPy, nunca se escriben.

Cada escena es una lista de piezas: un signo ("+"), o un bloque {"e": "expresión", …}:
  n nombre · como: expresión con la forma a la que se estira (lo añadido sale como fantasma) · si: máscara (sí/no por celda)
  marca: máscara de celdas resaltadas · c: clase de todas · pie, lado: expresión que se dibuja debajo o a la derecha
  pieVer, ladoVer: cuántos se enseñan · ef, ec: nombres de filas y columnas · lista: es una lista de Python · letra: texto tal cual
{"error": "código"} ejecuta el código, espera un error y enseña su mensaje.
"""
import numpy as np


def texto(a):
    """Los números de un array, todos con los mismos decimales, como hace NumPy (sin pasar de dos)."""
    a = np.asarray(a)
    if a.dtype.kind == "f":
        v = [round(float(x), 2) for x in a.ravel() if np.isfinite(x)]
        d = max([len(repr(x).split(".")[1]) for x in v] or [1])
        s = [format(float(x), f".{d}f") if np.isfinite(x) else str(x) for x in a.ravel()]
    else: s = [str(x) for x in a.ravel()]
    return np.array(s, dtype=object).reshape(a.shape)


def rejilla(a):
    a = np.asarray(a); return a.reshape(1, -1) if a.ndim < 2 else a


def bloque(p, ns):
    ev = lambda x: eval(x, ns)
    a = p["e"] if p.get("letra") else ev(p["e"]); f = np.shape(a); s = np.array(a, dtype=object) if p.get("letra") else texto(a); c = np.full(rejilla(s).shape, p.get("c", ""), dtype=object)
    if "como" in p:
        F = np.shape(ev(p["como"])); i = np.broadcast_to(np.arange(int(np.prod(f)) or 1).reshape(f), F); s = np.broadcast_to(s, F); c = np.full(rejilla(s).shape, "fan", dtype=object)
        visto = set()
        for k, x in np.ndenumerate(rejilla(i)):
            if int(x) not in visto: visto.add(int(x)); c[k] = p.get("c", "")
    if "si" in p: c = np.where(rejilla(ev(p["si"])), "ok", "no").astype(object)
    if "marca" in p: c = np.where(rejilla(ev(p["marca"])), "on", c).astype(object)
    b = {"n": p.get("n", p["e"] if not p.get("letra") else ""), "v": rejilla(s).tolist()}
    if not p.get("letra"): b["f"] = "" if p.get("lista") or p.get("sin") else str(tuple(int(x) for x in f)) if f else "un número"
    if (c != "").any(): b["c"] = c.tolist()
    for k in ("pie", "lado"):
        if k in p: b[k] = [x if i < p.get(k + "Ver", 99) else "" for i, x in enumerate(texto(ev(p[k])).ravel().tolist())]
    for k in ("ef", "ec"):
        if k in p: b[k] = [str(x) for x in (ev(p[k]) if isinstance(p[k], str) else p[k])]
    if p.get("lista"): b["lista"] = 1
    return b


def escenas(x, ns0):
    sal = []
    for s in x["pide"]:
        ns = dict(ns0); r = {"b": []}
        if s.get("antes"): exec(s["antes"], ns)
        for p in s["b"]:
            if isinstance(p, str): r["b"].append(p)
            elif "error" in p:
                try: exec(p["error"], ns); raise AssertionError("no ha fallado: " + p["error"])
                except (ValueError, TypeError, IndexError) as e: r["error"] = f"{type(e).__name__}: {str(e).strip()}"
            else: r["b"].append(bloque(p, ns))
        if s.get("col"): r["col"] = 1
        r["t"] = s["t"]; sal.append(r)
    return sal
