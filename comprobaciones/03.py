#!/usr/bin/env python3
"""Capítulos 3 a 6: cada bloque de código con su salida, el solucionario y lo que dice el texto, ejecutado con NumPy."""
import ast, contextlib, io, json, pathlib, re, statistics, sys, timeit, warnings
import numpy as np
R = pathlib.Path(__file__).resolve().parent.parent; bien = mal = 0
def ok(c, q):
    global bien, mal
    if c: bien += 1
    else: mal += 1; print("MAL", q)
ig = lambda a, b: np.shape(a) == np.shape(b) and np.allclose(a, b)
T = {f[:2]: (R / f"capitulos/{f}.md").read_text() for f in ("03-una-operacion", "04-ejes", "05-mascaras", "06-formas")}
for k, t in T.items():
    ns = {}
    for p in ("03-notas", "04-ejes"): exec((R / f"programas/{p}.py").read_text().split("\nprint")[0], ns)
    n = 0
    for cod, sal in re.findall(r"```python\n((?:(?!```).)*)```(?:\n\n```text\n((?:(?!```).)*)```)?", t.split("## Ejercicios")[0], re.S):
        f = io.StringIO()
        if k == "03" and "enteras" in cod: ns["enteras"] = None
        if k == "03" and cod.startswith("print(notas"): exec("notas = np.array([8.5, 6.0, 9.2, 4.8, 7.1, 5.5, 6.7])", ns)
        with contextlib.redirect_stdout(f): exec(cod, ns)
        if sal: n += 1; ok(f.getvalue().rstrip() == sal.rstrip(), (k, cod[:50], f.getvalue()))
    ok(n >= {"03": 5, "04": 4, "05": 3, "06": 1}[k], (k, n, "bloques"))
    e, r = t.split("## Ejercicios")[1].split("## Solucionario"); ne = re.findall(r"^(\d)\. ", e, re.M); ok(ne == re.findall(r"^(\d)\. ", r, re.M) == [str(i + 1) for i in range(len(ne))], (k, "numeración"))
    for c in re.findall(r"rejilla\.mjs\n(\{.*\})\n", t):
        for v in json.loads(c)["variantes"]: ok(len(v["escenas"]) == len(v["pide"]) >= 2, v["codigo"])
    for c in re.findall(r"taller\.mjs\n(\{.*\})\n", t):
        for v in json.loads(c)["ejemplos"]: ok(("error" in v["visto"]) == (v["nombre"] in ("Tamaños que no casan", "Una fila que no existe", "El que falla", "El que no encaja")) and "avisos" not in v["visto"], v)
notas = np.array([8.5, 6.0, 9.2, 4.8, 7.1, 5.5, 6.7]); t = np.array([[9, 8, 7], [6, 5, 4], [7, 9, 5], [6, 2, 4]]); al = np.array(["Lucía", "Marc", "Aisha", "Pau"])
def falla(c, e, trozo=""):
    try: eval(c, {"np": np, "t": t, "notas": notas}); ok(False, c)
    except e as x: ok(trozo in str(x), (c, str(x)))
# 3
ok(ig(np.array([0, 20, 37, 100]) * 1.8 + 32, [32, 68, 98.6, 212]), "3.1"); ok([0] * 3 == [0, 0, 0] and ig(np.array([0]) * 3, [0]) and ig(np.array([1, 2]) + 10, [11, 12]), "3.2"); falla("[10, 20, 30] * 1.21", TypeError)
x = np.linspace(0, 10, 101); ok(len(x) == 101 and np.allclose(np.diff(x), .1), "3.5"); ok((np.arange(1, 101) ** 2).sum() == 338350, "3.6"); ok((np.array([200], np.uint8) + np.array([100], np.uint8))[0] == 44, "3.7")
ok(ig(np.arange(0, 10, 2), [0, 2, 4, 6, 8]) and ig(np.linspace(0, 1, 5), [0, .25, .5, .75, 1]), "crear")
L = [float(i % 11) for i in range(10**6)]; A = np.array(L); ms = lambda g: statistics.median(timeit.repeat(g, number=1, repeat=7)) * 1000
a, b, c, d = ms(lambda: [v + .5 for v in L]), ms(lambda: A + .5), ms(lambda: sum(L)), ms(lambda: sum(A)); ok(a / b > 15 and d / c > 5, (a, b, c, d)); ok(A.nbytes == 8e6 and 31e6 < sys.getsizeof(L) + 24 * len(L) < 34e6, "memoria")
# 4
ok(t.shape == (4, 3) and ig(t.mean(axis=0), [7, 6, 5]) and ig(t.mean(axis=1), [8, 5, 7, 4]) and t.mean() == 6, "medias"); ok(t[1, 2] == 4 and t[0, 0] == 9 and ig(t[:, 2], [7, 4, 5, 4]) and ig(t.max(axis=0), [9, 9, 7]) and ig(t[:2, 1:], [[8, 7], [5, 4]]), "trozos")
ok(np.zeros((365, 5)).mean(axis=0).shape == (5,) and np.arange(24).reshape(2, 3, 4).size == 24 and np.arange(12).reshape(3, -1).shape == (3, 4), "formas"); falla("np.arange(6).reshape(4, 2)", ValueError, "cannot reshape array of size 6 into shape (4,2)"); falla("np.arange(24).reshape(5, 5)", ValueError)
ok(ig(t @ np.array([.5, .3, .2]), [8.3, 5.3, 7.2, 4.4]) and np.isclose((t @ np.array([.2, .3, .5]))[3], 3.8) and t.T.shape == (3, 4), "pesos")
# 5
ok((notas >= 5).sum() == 6 and round((notas >= 5).mean(), 2) == .86 and (notas >= 7).sum() == 3 and ig(notas[(notas >= 5) & (notas <= 6)], [6, 5.5]) and len(notas[(notas >= 5) & (notas < 7)]) == 3, "máscaras"); falla("5 <= notas < 7", ValueError, "The truth value of an array with more than one element is ambiguous. Use a.any() or a.all()"); falla("notas >= 5 & notas < 7", TypeError)
ok((t < 5).sum() == 3 and (notas < 5).any() and not (notas >= 5).all() and notas.argmax() == 2 and list(np.flatnonzero(notas < 5)) == [3], "alguno"); h = np.array([8.5, np.nan, 4.0]); ok(np.isnan(h.mean()) and np.nanmean(h) == 6.25 and not (h == np.nan).any(), "hueco")
ok(list(al[(t >= 5).all(axis=1)]) == ["Lucía", "Aisha"], "5.6"); h = np.array([7, np.nan, 3, 9]); ok((h >= 5).mean() == .5 and round((h[~np.isnan(h)] >= 5).mean(), 2) == .67, "5.5"); z = np.arange(8); ok(((~((z > 2) & (z < 5))) == ((z <= 2) | (z >= 5))).all(), "5.7")
# 6
f = lambda a, b: np.broadcast_shapes(a, b); ok(f((5, 2), (2,)) == (5, 2) and f((5, 1), (1, 3)) == (5, 3) and f((2, 3, 4), (3, 1)) == (2, 3, 4), "6.1"); falla("np.ones((5, 2)) - np.ones(5)", ValueError, "could not be broadcast together"); falla("t - t.mean(axis=1)", ValueError)
ok(np.allclose((t / t.sum(axis=1, keepdims=True)).sum(axis=1), 1), "6.2"); v = np.random.default_rng(1).random((12, 12)); ok(not np.allclose((v / v.sum(axis=1)).sum(axis=1), 1) and np.allclose((v / v.sum(axis=1, keepdims=True)).sum(axis=1), 1), "6.3")
km = np.array([0, 40, 100, 180]); ok((np.diag(abs(km[:, None] - km)) == 0).all() and abs(km[:, None] - km)[1, 3] == 140, "6.4"); q = np.arange(3); ok((q[:, None].shape, q[None, :].shape, (q[:, None] + q[None, :]).shape) == ((3, 1), (1, 3), (3, 3)), "6.6")
m = t - t.mean(axis=0); p = t - t.mean(axis=1)[:, None]; ok((m[1] == -1).all() and list(p[3]) == [2, -2, 0], "Marc y Pau"); b0 = np.broadcast_to(np.arange(3), (10**5, 3)); ok(b0.strides[0] == 0, "no se copia"); ok(10**5 * 10**5 * 8 == 80e9 and 10**8 * 8 == 800e6, "memoria 6")
print(f"NumPy {np.__version__} · lista {a:.0f} ms, array {b:.1f} ms · bien {bien} MAL: {mal}"); sys.exit(bool(mal))
