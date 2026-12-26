#!/usr/bin/env python3
"""Ejecuta con pandas el código de cada visualizador y guarda en el capítulo lo que sale («visto»).

    pip install pandas==3.1.2 matplotlib==3.11.2 seaborn==0.13.2 sympy==1.14.0 scipy==1.18.1 scikit-learn==1.10.0 requests==2.34.2 openpyxl==3.1.5 polars==2.2.0 duckdb==2.0.1 && python3 herramientas/graba.py          # escribe
    python3 herramientas/graba.py --mira                                # solo dice si algo ha cambiado
"""
import importlib, json, os, pathlib, re, sys, tempfile
import numpy as np
import pandas as pd
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from escenas import escenas
import ciencias, dibujos, fuera, proyectos, tablas
RAIZ = pathlib.Path(__file__).resolve().parent.parent
T = (RAIZ / "widgets/taller.mjs").read_text()
exec(re.search(r"# <mira>\n(.*?)# </mira>", T, re.S)[1])            # mira() y ejecuta(), las mismas del navegador
programa = lambda n: "\n\n\n".join((RAIZ / f"programas/{x}.py").read_text().split("\nif __name__")[0].split("\nprint")[0].strip() for x in n.split("+"))   # lo que prepara los datos; con «+», varios seguidos
DATOS = programa("12-agrupar")

VERSIONES = {n: {n.lower(): importlib.import_module(n.lower()).__version__} for n in ("pandas", "NumPy", "Matplotlib", "seaborn", "SymPy", "SciPy", "requests", "openpyxl", "Polars")}
VERSIONES["scikit-learn"] = {"scikit-learn": importlib.import_module("sklearn").__version__}


def prepara(t):
    ns = {}; exec(t, ns); return ns


def tabla():
    return prepara(DATOS)


def num(x, d=None):
    s = f"{round(float(x), 6):.2f}" if d is None else f"{x:.{d}f}"
    return s


def cuenta(que, g, col):
    v = [float(x) for x in g[col].dropna()] if col else []
    if que == "mean":
        return ["(" + " + ".join(num(x, 1) for x in v) + f") / {len(v)}", num(sum(v) / len(v))] if v else ["ninguna nota", "NaN"]
    if que == "count": return ["notas que hay", str(len(v))]
    if que == "size": return ["filas", str(len(g))]
    if que == "max": return ["la más alta", num(max(v), 1)]
    raise ValueError(que)


def grupos(x):
    """Los montones los hace pandas; aquí solo se apuntan, con la cuenta de cada uno escrita."""
    o, ns = x["op"], tabla(); a = ns["alumnos"]
    por = o["por"] if len(o["por"]) > 1 else o["por"][0]
    G = [(k, g) for k, g in a.groupby(por, dropna=o.get("dropna", True))]
    r = ejecuta(x["codigo"], ns); assert "error" not in r and "avisos" not in r, r
    sal = r["valor"]; gs = []
    for k, g in G:
        k = k if isinstance(k, tuple) else (k,)
        d = {"clave": ["NaN" if pd.isna(y) else str(y) for y in k], "filas": [int(i) for i in g.index]}
        d["cuentas"] = [cuenta(q, g, o.get("columna")) for q in o["cuentas"]]
        if o["tipo"] == "elige":
            d["va"] = str(d["filas"][0]) not in [f[0] for f in sal["filas"]]
            d["cuentas"][0] = [d["cuentas"][0][0] + ": " + d["cuentas"][0][1], "se va" if d["va"] else "se queda"]
        gs.append(d)
    # la cuenta escrita tiene que ser la de pandas
    if o["tipo"] == "cuenta":
        for d, f in zip(gs, sal["filas"], strict=True):
            assert f[:len(d["clave"])] == d["clave"] and [float(y) for y in f[len(d["clave"]):]] == [float(c[1]) for c in d["cuentas"]], (d, f)
    dentro = {i for d in gs for i in d["filas"]}
    m = mira(tabla()["alumnos"]); m = {       # la de antes de ejecutar: el código puede añadirle columnas
         "columnas": m["columnas"], "num": m["num"], "filas": [f[1:] for f in m["filas"]]}
    v = {"pandas": pd.__version__, "tabla": m, "grupos": gs, "fuera": [i for i in a.index if i not in dentro], "salida": sal}
    if o["tipo"] != "cuenta": v["quedan"] = [int(f[0]) for f in sal["filas"]]
    return v


def main(escribe):
    fuera.enchufa(); os.chdir(tempfile.mkdtemp())            # algún programa escribe archivos: aquí no estorban
    cambia = 0
    for f in sorted((RAIZ / "capitulos").glob("*.md")):
        t = f.read_text()
        def pon(m):
            c = json.loads(m[3])
            if m[2] == "grupos":
                for x in c["variantes"]: x["visto"] = grupos(x)
            elif m[2] == "taller":
                if c.get("libreria") in ("Matplotlib", "seaborn", "SciPy", "scikit-learn") or c.get("carga") == "informe": prepara_dibujo()
                c["datos"] = programa(c["programa"]) if "programa" in c else DATOS
                for x in c["ejemplos"]:
                    x["visto"] = {**(VERSIONES[c.get("libreria", "pandas")]), **ejecuta(x["codigo"], prepara(c["datos"]))}
            elif m[2] == "rejilla":
                for x in c["variantes"]: x["escenas"] = escenas(x, prepara(programa(c["programa"])))
            elif m[2] == "tabla":
                for x in c["variantes"]: x["escenas"] = tablas.escenas(x, lambda: prepara(programa(c.get("programa", "12-agrupar"))), mira)
            elif m[2] == "lector":
                c["texto"] = (RAIZ / "datos" / c["archivo"]).read_text().strip(); c["visto"] = tablas.lector(c, c["texto"], mira)
            elif m[2] == "juntar": tablas.juntar(c, prepara(programa(c["programa"])), mira)
            elif m[2] == "forma": tablas.forma(c, prepara(programa(c["programa"])), mira)
            elif m[2] == "calendario": tablas.calendario(c, prepara(programa(c["programa"])))
            elif m[2] == "figura": prepara_dibujo(); dibujos.figura(c, lambda: prepara(programa(c["programa"])), figuras)
            elif m[2] in ("arbol", "despeja", "biseccion", "ajuste", "frontera"): getattr(ciencias, m[2])(c, lambda: prepara(programa(c["programa"])), formula)
            elif m[2] in ("viaje", "aplana", "hoja", "tres", "plan"): getattr(fuera, m[2])(c, lambda: prepara(programa(c["programa"])), mira)
            elif m[2] in ("cadena", "residuos"): prepara_dibujo(); getattr(proyectos, m[2])(c, lambda: prepara(programa(c["programa"])), mira, figuras)
            elif m[2] == "tramos": dibujos.tramos(c, prepara(programa(c["programa"])))
            else: return m[0]
            return m[1] + json.dumps(c, ensure_ascii=False) + "\n```"
        n = re.sub(r"(```\{anywidget\} \.\./widgets/(\w+)\.mjs\n)(\{.*?\})\n```", pon, t, flags=re.S)
        if n != t:
            cambia += 1
            if escribe: f.write_text(n)
            print(("grabado: " if escribe else "HA CAMBIADO: ") + f.name)
    return cambia


if __name__ == "__main__":
    mal = main("--mira" not in sys.argv)
    sys.exit(1 if mal and "--mira" in sys.argv else 0)
