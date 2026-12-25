"""Convierte lo que pide un capítulo en escenas para widgets/tabla.mjs y widgets/lector.mjs. Los datos salen de pandas, nunca se escriben.

Cada escena es una lista de piezas: un signo ("→"), o un bloque:
  {"e": "expresión"}  una tabla, una columna o un valor · n nombre · filas, apaga: máscara de filas · cols: columnas resaltadas
                      cel: lista de (posición de fila, columna) resaltadas · ind: resalta las etiquetas · dt: enseña los tipos · c: clase de lo resaltado
  {"texto": "…", "n"} texto tal cual, línea a línea · marca: trozo que se resalta en cada línea
{"error": "código"} espera un error y enseña su mensaje; {"aviso": "código"} hace lo mismo con un aviso. «antes» se ejecuta primero, sin enseñarse.
"""
import itertools, re, warnings
import numpy as np
import pandas as pd


def bloque(p, ns, mira):
    if "texto" in p: return {"k": "texto", "n": p.get("n", ""), "l": p["texto"].split("\n"), **({"m": p["marca"]} if "marca" in p else {})}
    v = eval(p["e"], ns); n = p.get("n", p["e"])
    if not isinstance(v, (pd.Series, pd.DataFrame)):
        return {"k": "valor", "n": n, "v": str(round(float(v), 2)) if isinstance(v, float) else str(v)}
    m = mira(v); nf = len(v)
    b = {"k": "tabla", "n": n, "s": ("una fila, de pie" if not isinstance(v.name, (str, type(None))) else f"{nf} filas") if v.ndim == 1 else f"{nf} × {v.shape[1]}", "ix": m["indice"][0], "cols": m["columnas"], "num": m["num"], "f": m["filas"]}
    if v.ndim == 1: b["serie"] = 1
    if p.get("dt"): b["dt"] = [str(v.dtype)] if v.ndim == 1 else [str(x) for x in v.dtypes]
    for k in ("filas", "apaga"):
        if k in p: b[k] = [i for i, x in enumerate(np.broadcast_to(np.asarray(eval(p[k], ns)), nf)) if x]
    if "cols" in p: b["rc"] = [m["columnas"].index(c) for c in p["cols"]]
    if "cel" in p: b["cel"] = [[int(i), m["columnas"].index(c)] for i, c in eval(p["cel"], ns)]
    for k in ("ind", "c"):
        if k in p: b[k] = p[k]
    return b


def escenas(x, nuevo, mira):
    sal = []
    for s in x["pide"]:
        ns = nuevo(); r = {"b": []}
        with warnings.catch_warnings():
            warnings.simplefilter("ignore")
            if s.get("antes"): exec(s["antes"], ns)
        for p in s["b"]:
            if isinstance(p, str): r["b"].append(p)
            elif "error" in p:
                try: exec(p["error"], ns)
                except Exception as e: r["error"] = f"{type(e).__name__}: {str(e).strip().splitlines()[0]}"
                else: raise AssertionError("no ha fallado: " + p["error"])
            elif "aviso" in p:
                with warnings.catch_warnings(record=True) as w:
                    warnings.simplefilter("always"); exec(p["aviso"], ns)
                assert w, "no ha avisado: " + p["aviso"]
                r["aviso"] = f"{w[0].category.__name__}: " + re.split(r"(?<=\.)\s", str(w[0].message).strip())[0]
            else: r["b"].append(bloque(p, ns, mira))
        r["t"] = s["t"]; sal.append(r)
    return sal


def lector(c, texto, mira):
    """Todas las combinaciones de opciones de read_csv, leídas de verdad. La primera opción es el separador: sin ella no hay columnas."""
    import io
    O = [o["codigo"] for o in c["opciones"]]; cols, casos = [], {}
    for u in itertools.product((0, 1), repeat=len(O)):
        if not u[0] and any(u): continue
        a = eval("dict(" + ", ".join(o for o, x in zip(O, u) if x) + ")")
        t = pd.read_csv(io.StringIO(texto), index_col=False if not u[0] else None, **a) if u[0] else pd.read_csv(io.StringIO(texto))
        m = mira(t); k = []
        for j, nom in enumerate(m["columnas"]):
            d = [nom, str(t.dtypes.iloc[j]), int(m["num"][j]), [f[j + 1] for f in m["filas"]]]
            if d not in cols: cols.append(d)
            k.append(cols.index(d))
        casos["".join(map(str, u))] = [k, [f[0] for f in m["filas"]]]
    return {"pandas": pd.__version__, "cols": cols, "casos": casos}


def corta(t, mira):
    m = mira(t); k = len(m["indice"])
    return {"cols": m["columnas"], "num": m["num"], "f": [f[k:] for f in m["filas"]]}


def juntar(c, ns, mira):
    """De cada fila del resultado, qué fila de la izquierda y cuál de la derecha la han hecho. Lo dice pandas, con dos columnas de paso."""
    L, D, k = eval(c["izq"], ns), eval(c["der"], ns), c["clave"]
    for v in c["variantes"]:
        r = eval(v["codigo"], ns); p = L.assign(_i=range(len(L))).merge(D.assign(_j=range(len(D))), on=k, how=v["how"])
        assert p.drop(columns=["_i", "_j"]).equals(r), v["codigo"]
        v["sal"] = corta(r[c["ver"]], mira); v["de"] = [[None if pd.isna(x) else int(x) for x in f] for f in p[["_i", "_j"]].to_numpy()]
    c["tablas"] = [{"n": c["izq"], **corta(L[c["verIzq"]], mira)}, {"n": c["der"], **corta(D, mira)}]


def forma(c, ns, mira):
    """Las tres vistas de los mismos datos: ancha, larga y otra vez ancha."""
    for v in c["vistas"]: v["tabla"] = corta(eval(v["codigo"], ns), mira)


def calendario(c, ns):
    """Los montones de cada código, y en cuál cae cada fecha."""
    t = ns["clases"]; c["dias"] = [[d.strftime("%Y-%m-%d"), int(h)] for d, h in zip(t["dia"], t["horas"])]
    for v in c["variantes"]:
        r = eval(v["codigo"], ns); v["sal"] = [[str(i.date()) if hasattr(i, "date") else str(i), int(x)] for i, x in r.items()]
        q = [str(x) for x in eval(v["cae"], ns)]; e = [x[0] for x in v["sal"]]; v["en"] = [e.index(x) for x in q]
        assert all(sum(h for (_, h), k in zip(c["dias"], v["en"]) if k == i) == x[1] for i, x in enumerate(v["sal"])), v["codigo"]
