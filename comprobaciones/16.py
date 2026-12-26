#!/usr/bin/env python3
"""Lo que afirman los capítulos 16, 17 y 18 (texto y solucionario), ejecutado.

    pip install pandas==3.1.2 matplotlib==3.11.2 seaborn==0.13.2 && python3 comprobaciones/16.py
"""
import io, json, pathlib, re, tempfile, warnings
import matplotlib; matplotlib.use("svg")
import matplotlib.pyplot as plt, numpy as np, pandas as pd, seaborn as sns
RAIZ = pathlib.Path(__file__).resolve().parent.parent; bien = mal = 0
def ok(q, v, e=True):
    global bien, mal
    if v == e: bien += 1
    else: mal += 1; print("MAL", q, repr(v), "≠", repr(e))
def datos(n):
    ns = {}; exec((RAIZ / f"programas/{n}.py").read_text().split("\nprint")[0], ns); return ns

# Cada bloque de Python seguido de su salida tiene que dar esa salida; los demás, funcionar.
import os; os.chdir(tempfile.mkdtemp())
import contextlib
for cap, prog in (("16-primer-grafico", "16-semanas"), ("17-que-grafico", "17-grupos"), ("18-seaborn", "18-curso")):
    t = (RAIZ / f"capitulos/{cap}.md").read_text()
    for m in re.finditer(r"^( *)```python\n(.*?)^\1```\n(?:\n```text\n(.*?)```)?", t, re.S | re.M):
        cod = "\n".join(l[len(m[1]):] for l in m[2].split("\n"))
        ns = datos(prog); ns["fig"], ns["ax"] = plt.subplots(); s = io.StringIO()
        if "semanas.index, semanas" in cod and cod.startswith("plt"): plt.figure()
        try:
            with contextlib.redirect_stdout(s): exec(cod, ns)
            if m[3] is not None: ok(cap + " " + cod[:50], s.getvalue().rstrip(), m[3].rstrip())
            else: ok(cap, True)
        except Exception as e: ok(cap + " " + cod[:60], repr(e))
        plt.close("all")

D = datos("16-semanas"); sem, mes = D["semanas"], D["meses"]
f, ax = plt.subplots()
ok("16 medida", (f.get_size_inches().tolist(), f.dpi), ([6.4, 4.8], 100.0))
ok("16 ancho de barra", ax.bar(sem.index, sem)[0].get_width(), 0.8)
ok("16 regla vacía", plt.subplots()[1].get_xlim(), (0.0, 1.0))
ok("16 meses", mes.tolist(), [2, 6, 3]); ok("16 semanas", (int(sem.max()), int(sem.min()), int(sem.sum())), (3, 0, 11))
ok("16 última", sem.idxmax(), pd.Timestamp("2026-04-12"))
f, (a, b) = plt.subplots(1, 2, sharey=True); a.bar([1], [6]); b.bar([1], [3]); ok("16 sharey", a.get_ylim(), b.get_ylim())
f, e = plt.subplots(2, 2); ok("16 array", (type(e).__name__, e.shape), ("ndarray", (2, 2)))
try: e.set_title("Notas"); ok("16 título al array", False)
except AttributeError: ok("16 título al array", True)
ok("16 pandas da ax", isinstance(sem.plot.bar(), matplotlib.axes.Axes)); plt.close("all")
f, ax = plt.subplots(); f.savefig("a.png", dpi=200); ok("16 píxeles", plt.imread("a.png").shape[:2], (960, 1280))
f, ax = plt.subplots(figsize=(10, 4)); f.savefig("a.png", dpi=300); ok("16 cartel", plt.imread("a.png").shape[1], 3000); plt.close("all")
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    for n in range(20): plt.subplots()
    antes = len(w); plt.subplots(); ok("16 aviso en la 21", (antes, len(w)), (0, 1))
plt.close("all")
dias = D["clases"]["dia"].diff().dt.days.dropna(); ok("16 entre clases", (dias.min(), dias.max()), (3.0, 14.0))
ok("16 medias", (round(sem.mean(), 2), round(sem[sem > 0].mean(), 2)), (1.57, 1.83))

D = datos("17-grupos"); g, est = D["grupos"], D["estudio"]
ok("17 medias", g.mean().tolist(), [6.0] * 3); ok("17 veinte", len(g), 20); ok("17 nadie en medio", int(g["B"].between(5, 7, inclusive="neither").sum()), 0)
q = lambda x: g[x].quantile([0, .25, .5, .75, 1]).tolist(); ok("17 misma caja", q("B"), q("C")); ok("17 otra caja", q("A") != q("B"))
c = plt.subplots()[1].boxplot(g, tick_labels=g.columns); ok("17 sueltos", [sorted(x.get_ydata().tolist()) for x in c["fliers"]], [[5.0, 5.0, 7.0, 7.0], [], []])
ok("17 bigotes B y C", [x.get_ydata()[1] for x in c["whiskers"][2:]], [3.0, 9.0, 3.0, 9.0])
ok("17 menos de 5", (g < 5).sum().tolist(), [0, 9, 6]); ok("17 dos tramos", np.histogram(g["B"], 2, (0, 10))[0].tolist(), [9, 11]); ok("17 el 10", np.histogram([10], 2, (0, 10))[0].tolist(), [0, 1])
ok("17 repetidas", est["horas"].value_counts().loc[lambda s: s > 1].sort_index().index.tolist(), [2, 4, 6])
def picos(n):
    h = np.histogram(g["B"], n, (0, 10))[0]; return [x for x in h]
for n in range(7, 22):                                   # dos montones con un valle en medio
    h = picos(n); m = n // 2; v = min(h[m - 1:m + 2]); ok(f"17 {n} tramos", max(h[:m]) >= 4 and max(h[m:]) >= 4 and v <= 1)
for n in range(22, 26):                                  # huecos dentro de un montón
    h = picos(n); i = [k for k, x in enumerate(h) if x]; ceros = "".join("0" if x == 0 else "x" for x in h[i[0]:i[-1] + 1]); ok(f"17 {n} huecos", len(re.findall("0+", ceros)) > 1)
for x, y in D["cuatro"]: ok("17 Anscombe", (np.mean(x), round(np.mean(y), 1), round(np.corrcoef(x, y)[0, 1], 2), np.polyfit(x, y, 1).round(2).tolist()), (9.0, 7.5, 0.82, [0.5, 3.0]))
ok("17 barra cortada", (64 - 61) / (62 - 61), 3.0); ok("17 correlación", round(est.corr().iloc[0, 1], 2) > .9)

D = datos("18-curso"); cu = D["curso"]
ok("18 alumnos", cu["grupo"].value_counts().tolist(), [8, 8]); r = np.polyfit(cu["horas"], cu["nota"], 1).round(2).tolist(); ok("18 recta", r, [0.57, 3.39])
plt.close("all"); l = [x.get_ydata() for x in sns.barplot(cu, x="grupo", y="nota", seed=1).lines]
ok("18 raya", l[0].round(1).tolist(), [5.6, 7.3]); ok("18 se pisan", l[1][1] > l[0][0])
plt.close("all"); ok("18 sin raya", all(np.ptp(x.get_ydata()) == 0 or np.isnan(x.get_ydata()).all() for x in sns.barplot(D["notas"].query("nombre == 'Marc'"), x="materia", y="nota").lines))
a = cu.pivot(index="horas", columns="grupo", values="nota"); m = cu.groupby("grupo")["nota"].mean()
ok("18 diferencia", (round((a["mañana"] - a["tarde"]).mean(), 2), round(m["mañana"] - m["tarde"], 2)), (1.12, 1.12))
ok("18 al revés solo con seis", a.index[a["mañana"] < a["tarde"]].tolist(), [6]); ok("18 ningún punto tapa a otro", int(cu.duplicated(["horas", "nota"]).sum()), 0)
plt.close("all"); ax = sns.regplot(cu, x="horas", y="nota", seed=1); b = ax.collections[1].get_paths()[0].vertices
den = 0
for x, y in cu[["horas", "nota"]].to_numpy(): v = b[np.abs(b[:, 0] - x) < .05, 1]; den += v.min() < y < v.max()
print("  puntos dentro de la banda:", den, "de 16"); ok("18 banda", den, 7)
ok("18 rejilla", (hasattr(sns.relplot(cu, x="horas", y="nota", col="grupo"), "savefig"), type(sns.scatterplot(cu, x="horas", y="nota")).__name__), (True, "Axes")); plt.close("all")
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always"); sns.relplot(cu, x="horas", y="nota", ax=plt.subplots()[1]); ok("18 relplot sin ax", any("does not accept the `ax`" in str(x.message) for x in w))
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always"); sns.boxplot(cu, x="grupo", y="nota"); ok("18 aviso de vert", any("vert" in str(x.message) and "3.13" in str(x.message) for x in w))
try: sns.barplot(D["boletin"], x="materia", y="nota"); ok("18 ancha", False)
except ValueError: ok("18 ancha", True)
azar = np.random.default_rng(1); x = azar.choice(cu[cu["grupo"] == "mañana"]["nota"].to_numpy(), size=(1000, 8)).mean(axis=1); ok("18 bootstrap", np.percentile(x, [2.5, 97.5]).round(1).tolist(), [5.6, 7.3])
print("bien", bien, "MAL:", mal); raise SystemExit(bool(mal))
