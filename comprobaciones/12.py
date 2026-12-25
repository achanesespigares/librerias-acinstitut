#!/usr/bin/env python3
"""Lo que afirma el capítulo 12, ejecutado con pandas. Uso: python3 comprobaciones/12.py (vale con cualquier pandas 2 o 3)"""
import pathlib, re, subprocess, sys, time, warnings
import numpy as np, pandas as pd
R = pathlib.Path(__file__).resolve().parent.parent; t = (R / "capitulos/12-agrupar.md").read_text()
bien = mal = 0
def ok(c, q):
    global bien, mal
    if c: bien += 1
    else: mal += 1; print("MAL", q)
ns = {}; exec((R / "programas/12-agrupar.py").read_text().split("\nprint")[0], ns); a = ns["alumnos"]
csv = pd.read_csv(R / "datos/alumnos.csv"); ok(csv.to_csv() == a.to_csv(), "csv igual que programa")
g = a.groupby("grupo")["nota"]; m = g.mean(); r2 = lambda s: [round(float(x), 6) for x in s]
ok(r2(m) == [7.2, 6.55], "medias"); ok(r2(a.fillna({"nota": 0}).groupby("grupo")["nota"].mean()) == [5.4, 6.55], "con cero")
ok(list(g.count()) == [3, 4] and list(g.size()) == [4, 4], "count y size")
ok(a.groupby("ciudad").size().sum() == 7 and a.groupby("ciudad", dropna=False).size().sum() == 8, "7 y 8")
ok(len(a.groupby(["ciudad", "grupo"]).size()) == 6, "seis montones")
# los bloques de código seguidos de su salida
b = re.findall(r"```python\n((?:(?!```).)*)```\n\n```text\n(.*?)```", t, re.S); ok(len(b) == 3, f"bloques {len(b)}")
import io, contextlib, ast
for cod, sal in b:
    n = dict(ns, alumnos=a.copy()); f = io.StringIO()
    with contextlib.redirect_stdout(f):
        arb = ast.parse(cod); u = arb.body.pop() if isinstance(arb.body[-1], ast.Expr) and "print" not in ast.unparse(arb.body[-1]) else None
        try:
            exec(compile(arb, "x", "exec"), n)
            if u: print(eval(compile(ast.Expression(u.value), "x", "eval"), n))
        except Exception as e: print(type(e).__name__ + ": " + str(e))
    ok(f.getvalue().rstrip() == sal.rstrip(), f"salida de {cod[:40]!r}: {f.getvalue()!r}")
ok(float(m["2A"]) == 7.2, "medias['2A']")
d = a["nota"] - g.transform("mean"); ok(round(d[0], 6) == 1.3 and round(d[3], 6) == -1.75, "Lucía y Pau")
ok(round((3 * 7.2 + 4 * 6.55) / 7, 2) == 6.83 == round(a["nota"].mean(), 2) and round(m.mean(), 6) == 6.875, "media de medias")
# solucionario
ok(r2(a.groupby("grupo")["edad"].mean()) == [17.75, 18.25], "1"); ok(a.groupby("ciudad")["nota"].max().to_dict() == {"Badalona": 6.7, "Barcelona": 9.2, "Sabadell": 4.8, "Terrassa": 5.5}, "2")
ok(a.loc[d.abs().idxmax(), "nombre"] == "Aisha" and round(d.abs().max(), 6) == 2.65, "6")
x = a.assign(aprobado=a["nota"] >= 5); ok(r2(x.groupby("grupo")["aprobado"].mean()) == [.75, .75] and r2(x.dropna(subset=["nota"]).groupby("grupo")["aprobado"].mean()) == [1, .75], "7")
# cada visualizador empieza con la tabla sin tocar
import json
W = [json.loads(x) for x in re.findall(r"widgets/grupos\.mjs\n(\{.*?\})\n```", t, re.S)]
ok(len(W) == 6 and all(v["visto"]["tabla"]["columnas"] == list(a.columns) for w in W for v in w["variantes"]), "tablas de partida")
# la velocidad
rng = np.random.default_rng(1); n = pd.DataFrame({"alumno": np.r_[np.arange(20000), rng.integers(0, 20000, 180000)], "nota": rng.integers(0, 101, 200000) / 10}); G = n.groupby("alumno")["nota"]
def tarda(f):
    v = []
    for _ in range(5): s = time.perf_counter(); y = f(); v.append(time.perf_counter() - s)
    return sorted(v)[2], y
t1, y1 = tarda(lambda: n.groupby("alumno")["nota"].agg("mean")); t2, y2 = tarda(lambda: n.groupby("alumno")["nota"].agg(lambda g: g.sum() / g.count()))
ok(np.allclose(y1, y2) and len(y1) == 20000, "dan lo mismo"); ok(t1 < .02 and t2 / t1 > 50, f"velocidad {t1*1000:.1f} ms y {t2*1000:.0f} ms: {t2/t1:.0f} veces")
print(f"pandas {pd.__version__} · con nombre {t1*1000:.1f} ms, con función {t2*1000:.0f} ms, {t2/t1:.0f} veces")
p = subprocess.run([sys.executable, str(R / "programas/12-agrupar.py")], capture_output=True, text=True); ok("7.20" in p.stdout and "6.55" in p.stdout, "programa")
if pd.__version__.startswith("3.1"): ok(subprocess.run([sys.executable, str(R / "herramientas/graba.py"), "--mira"]).returncode == 0, "lo grabado")
print("bien", bien, "MAL:", mal); sys.exit(bool(mal))
