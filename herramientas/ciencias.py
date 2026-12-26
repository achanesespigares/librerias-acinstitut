"""Lo que se guarda para los visualizadores de los capítulos 19, 20 y 21. Todo lo calculan SymPy, SciPy y scikit-learn.

arbol.mjs · una expresión de SymPy, como árbol, antes y después de cada operación.
despeja.mjs · la misma fórmula despejada para cada letra.
biseccion.mjs · los pasos de partir por la mitad.
ajuste.mjs · las medidas, y lo que encuentra curve_fit.
frontera.mjs · qué contesta k vecinos en cada punto del dibujo, y cuánto acierta.
"""
import numpy as np


def arbol(c, nuevo, formula):
    import sympy as sp
    def nodo(e):
        if e.is_Add: return ["+", [nodo(x) for x in e.as_ordered_terms()]]
        if e.is_Mul:
            k, resto = e.as_coeff_Mul()
            return ["×", [nodo(x) for x in ([] if k == 1 else [k]) + (list(resto.as_ordered_factors()) if resto.is_Mul else [resto])]]
        if e.is_Pow: return ["^", [nodo(x) for x in e.args]]
        return [e.func.__name__, [nodo(x) for x in e.args]] if e.args else [str(e), []]
    for x in c["variantes"]:
        ns = nuevo(); exec(c["antes"], ns); e = eval(x["codigo"], ns)
        assert isinstance(e, sp.Basic); x["visto"] = {"formula": formula(e), "texto": repr(e), "arbol": nodo(e)}


def despeja(c, nuevo, formula):
    import sympy as sp
    for f in c["formulas"]:
        ns = nuevo(); f["escrita"] = formula(eval(f["ley"], ns))
        for l in f["letras"]:
            sol = sp.solve(eval(f["ley"], ns), ns[l["letra"]]); assert sol
            l["escrita"] = formula(ns[l["letra"]]); l["sale"] = [formula(z) for z in sol]; l["texto"] = repr(sol)
            for z in sol: assert sp.simplify(eval(f["ley"], ns).lhs.subs(ns[l["letra"]], z) - eval(f["ley"], ns).rhs.subs(ns[l["letra"]], z)) == 0, (l, z)


def biseccion(c, nuevo, formula):
    for x in c["variantes"]:
        f = eval("lambda x: " + x["f"], nuevo()); a, b = x["entre"]; assert f(a) * f(b) < 0
        X = np.linspace(a, b, 81); x["curva"] = [round(float(y), 4) for y in f(X)]; x["pasos"] = []
        for _ in range(c["cuantos"]):
            m = (a + b) / 2; izq = bool(f(a) * f(m) <= 0)
            x["pasos"].append({"a": a, "b": b, "m": m, "fa": float(f(a)), "fm": float(f(m)), "izq": izq})
            a, b = (a, m) if izq else (m, b)


def ajuste(c, nuevo, formula):
    from scipy.optimize import curve_fit
    ns = nuevo(); t, T = ns["minuto"], ns["grados"]; p, _ = curve_fit(ns["cafe"], t, T)
    c["puntos"] = [[float(a), float(b)] for a, b in zip(t, T)]; suma = lambda *q: float(((T - ns["cafe"](t, *q)) ** 2).sum())
    c["mejor"] = {"sala": float(p[0]), "k": float(p[1]), "suma": suma(*p)}
    c["prueba"] = [[s, k, suma(s, k)] for s, k in ((15, .03), (21, .045), (30, .1))]      # para comprobar la cuenta del navegador


def frontera(c, nuevo, formula):
    from sklearn.neighbors import KNeighborsClassifier
    import pandas as pd
    ns = nuevo(); A, B, p, q = (ns[k] for k in ("X_train", "X_test", "y_train", "y_test"))
    (x0, x1), (y0, y1), (nx, ny) = c["x"], c["y"], c["malla"]
    gx, gy = np.meshgrid(x0 + (np.arange(nx) + .5) * (x1 - x0) / nx, y1 - (np.arange(ny) + .5) * (y1 - y0) / ny)
    G = pd.DataFrame({A.columns[0]: gx.ravel(), A.columns[1]: gy.ravel()}); c["casos"] = []
    junta = lambda X, y: [[round(float(a), 2), round(float(b), 2), int(k)] for (a, b), k in zip(X.to_numpy(), y)]
    c["train"], c["test"] = junta(A, p), junta(B, q)
    for k in c["vecinos"]:
        m = KNeighborsClassifier(n_neighbors=k).fit(A, p); z = m.predict(G).reshape(ny, nx)
        dice = {"train": [int(v) for v in m.predict(A)], "test": [int(v) for v in m.predict(B)]}
        c["casos"].append({"k": k, "mapa": ["".join(map(str, f)) for f in z], "dice": {n: "".join(map(str, v)) for n, v in dice.items()},
                           "bien": [int((m.predict(A) == p).sum()), int((m.predict(B) == q).sum())]})
