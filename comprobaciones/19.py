#!/usr/bin/env python3
"""Lo que afirman los capítulos 19, 20 y 21 (texto y solucionario), ejecutado con SymPy, SciPy y scikit-learn.

    pip install pandas==3.1.2 matplotlib==3.11.2 sympy==1.14.0 scipy==1.18.1 scikit-learn==1.10.0 && python3 comprobaciones/19.py
"""
import ast, contextlib, io, math, pathlib, re, warnings
import matplotlib; matplotlib.use("svg")
import matplotlib.pyplot as plt, numpy as np, pandas as pd, sympy as sp
from scipy import integrate, optimize, stats
warnings.simplefilter("ignore")
RAIZ = pathlib.Path(__file__).resolve().parent.parent; bien = mal = 0; SOL = []
def ok(q, v, e=True):
    global bien, mal
    if v == e: bien += 1
    else: mal += 1; print("MAL", q, repr(v), "≠", repr(e))
def datos(n):
    ns = {}; exec((RAIZ / f"programas/{n}.py").read_text().split("\nprint")[0], ns); return ns

# Los bloques de cada capítulo, en orden y en la misma sesión, como los leería alguien.
for cap, prog in (("19-sympy", "19-letras"), ("20-scipy", "20-cafe"), ("21-scikit-learn", "21-vinos")):
    t = (RAIZ / f"capitulos/{cap}.md").read_text(); ns = datos(prog); n = 0
    for m in re.finditer(r"^( *)```python\n(.*?)^\1```\n(?:\n```text\n(.*?)```)?", t, re.S | re.M):
        if m.start() > t.index("## Ejercicios") and n < 1000: ns, n = datos(prog), 1000        # el solucionario empieza de cero
        cod = "\n".join(l[len(m[1]):] for l in m[2].split("\n")); s = io.StringIO(); n += 1
        try:
            with contextlib.redirect_stdout(s): exec(cod, ns)
        except Exception as e: s.write(f"{type(e).__name__}: " + str(e).split("\n")[0])
        ok(cap + " " + cod[:60], s.getvalue().rstrip() if m[3] is not None else "Error: " in s.getvalue(), m[3].rstrip() if m[3] is not None else False)
        if n > 1000 and s.getvalue(): SOL.append(s.getvalue().split())
    x = re.findall(r"^(\d)\. ", t.split("## Ejercicios")[1].split("## Solucionario")[0], re.M); ok(cap + " numeración", x == re.findall(r"^(\d)\. ", t.split("## Solucionario")[1], re.M) and len(x) in (6, 7))

ok("solucionarios", SOL, [["3", "2"], ["23.45"], ["0"], ["27.0"], ["-1.088", "0.2091", "0.8789"], ["0.64", "0.81"], ["1.0", "0.75", "0.83", "0.8"]])

D = datos("19-letras"); x = D["x"]
ok("19.1", (math.sqrt(8), str(sp.sqrt(8)), str(sp.Rational(1, 10) + sp.Rational(2, 10)), 0.1 + 0.2), (2.8284271247461903, "2*sqrt(2)", "3/10", 0.30000000000000004))
E, m, g, h = sp.symbols("E m g h", positive=True); v = D["v"]; ok("19.2", sp.simplify(sp.solve(sp.Eq(E, m*g*h + m*v**2/2), h)[0] - (E - m*v**2/2)/(g*m)), 0)
ok("19.3", (sp.solve(x**2 == 9, x), sp.solve(sp.Eq(x**2, 9), x)), ([], [-3, 3])); ok("19.6", sp.solve(sp.log(x) + sp.log(x - 3) - sp.log(4), x), [4])
ok("19 dos tiempos sin positive", len(sp.solve(sp.Eq(sp.Symbol("s"), sp.Symbol("v")*sp.Symbol("t") + sp.Symbol("a")*sp.Symbol("t")**2/2), sp.Symbol("t"))), 2)
for f in (math.sin, np.sin):
    try: f(x); ok("19 sin de números", False)
    except TypeError: ok("19 sin de números", True)
ok("19 erf", sp.integrate(sp.exp(-x**2), x).has(sp.erf)); ok("19 infinito", sp.integrate(sp.exp(-x**2), (x, -sp.oo, sp.oo)), sp.sqrt(sp.pi)); ok("19 vértices", sp.solve(sp.diff(x**3 - 3*x, x), x), [-1, 1])

D = datos("20-cafe"); f = lambda z: np.cos(z) - z
ok("20 llamadas", optimize.root_scalar(f, bracket=[0, 1], method="brentq").function_calls, 8); ok("20 cuarenta vueltas", math.ceil(math.log2(1e12)), 40); ok("20.7", math.ceil(math.log2(1e10)), 34)
ok("20 en 1", round(float(f(1)), 2), -0.46); ok("20 mil", 2**-10 < 0.001); ok("20 un cero de tres", min(abs(optimize.brentq(lambda z: z**3 - z, -2, 3) - k) for k in (-1, 0, 1)) < 1e-9)
r = optimize.brentq(np.tan, 1, 2); ok("20 tangente", (round(r, 4), abs(np.tan(r)) > 1e11), (1.5708, True)); ok("20 raíz de 20", round(optimize.brentq(lambda z: z**3 - 20, 0, 20), 4), 2.7144)
p, c = optimize.curve_fit(D["cafe"], D["minuto"], D["grados"]); ok("20 a las 3 h", round(float(D["cafe"](180, *p)), 1), 21.4); rec = stats.linregress(D["curso"]["horas"], D["curso"]["nota"])
ok("20 intervalo", (round(rec.slope - 2*rec.stderr, 2), round(rec.slope + 2*rec.stderr, 2)), (0.39, 0.74)); ok("20 veinte horas", round(rec.intercept + 20*rec.slope, 1), 14.7)
ok("20 mismos alumnos que el 18", D["curso"]["nota"].tolist(), datos("18-curso")["curso"]["nota"].tolist())
s = lambda q: integrate.solve_ivp(lambda t, T: -0.0455*(T - (21 if t < 20 else 8)), [0, 60], [85], max_step=q).y[0][-1]; ok("20 ventana", abs(s(1) - s(.05)) < .05)

D = datos("21-vinos"); X, y, A, B, a, b = (D[k] for k in ("X", "y", "X_train", "X_test", "y_train", "y_test")); K = D["KNeighborsClassifier"]
ok("21 vinos", (len(X), D["vinos"].shape[1] - 1, sorted(y.unique()), len(A), len(B)), (178, 13, [0, 1, 2], 89, 89)); ok("21 el vago del texto", round((y == y.mode()[0]).mean(), 1), 0.4)
ok("21 con 71 no nombra una", len(set(K(71).fit(A, a).predict(B))), 2); ok("21 k=5", round(K(5).fit(A, a).score(B, b), 2), 0.80)
todas = D["vinos"].drop(columns="variedad"); ok("21 rangos", todas[["alcohol", "proline"]].agg(["min", "max"]).round().to_numpy().tolist(), [[11.0, 278.0], [15.0, 1680.0]]); ok("21 repetidos", int(X.duplicated().sum()), 0)
from sklearn.neighbors import KNeighborsRegressor
print("bien", bien, "MAL:", mal); raise SystemExit(bool(mal))
