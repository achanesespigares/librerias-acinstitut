#!/usr/bin/env python3
"""Capítulos 7 a 11: cada bloque de código con su salida, las escenas, el solucionario y lo que dice el texto, ejecutado con pandas."""
import ast, contextlib, io, json, os, pathlib, re, subprocess, sys, tempfile, timeit, warnings
import numpy as np, pandas as pd
R = pathlib.Path(__file__).resolve().parent.parent; bien = mal = 0; V3 = int(pd.__version__.split(".")[0]) >= 3
def ok(c, q):
    global bien, mal
    if c: bien += 1
    else: mal += 1; print("MAL", q)
def falla(f, e, trozo=""):
    try: f()
    except e as x: ok(trozo in str(x), str(x))
    else: ok(False, ("no falla", e))
carga = lambda n: (R / f"programas/{n}.py").read_text().split("\nprint")[0]
def nuevo(n="12-agrupar"):
    d = {"np": np}; exec(carga(n), d); return d
A = lambda: nuevo()["alumnos"]
os.chdir(tempfile.mkdtemp()); warnings.simplefilter("ignore")
T = {f[:2]: (R / f"capitulos/{f}.md").read_text() for f in ("07-la-tabla", "08-leer", "09-filas-y-columnas", "10-cambiar", "11-lo-que-falta")}
for k, t in T.items():
    n = 0
    for cod, sal in re.findall(r"```python\n((?:(?!```).)*)```\n\n```text\n((?:(?!```).)*)```", t.split("## Ejercicios")[0], re.S):
        d = nuevo("08-leer") if k == "08" else nuevo(); f = io.StringIO()
        if not V3 and "max()" in cod and k == "08": continue
        with contextlib.redirect_stdout(f): exec(cod, d)
        s = f.getvalue().rstrip(); n += 1
        ok(s == sal.rstrip(), (k, cod[:60], s))
    ok(n >= {"07": 2, "08": 3, "09": 3, "10": 5, "11": 5}[k] - (not V3 and k == "08"), (k, n, "bloques"))
    e, r = t.split("## Ejercicios")[1].split("## Solucionario"); ne = re.findall(r"^(\d)\. ", e, re.M); ok(ne == re.findall(r"^(\d)\. ", r, re.M) == [str(i + 1) for i in range(7)], (k, "numeración"))
    for c in re.findall(r"widgets/tabla\.mjs\n(\{.*\})\n", t):
        for v in json.loads(c)["variantes"]: ok(len(v["escenas"]) == len(v["pide"]) >= 2, v["codigo"])
    for c in re.findall(r"taller\.mjs\n(\{.*\})\n", t):
        for v in json.loads(c)["ejemplos"]:
            ok(("error" in v["visto"]) == (v["nombre"] in ("Un nombre mal escrito", "La media que falla", "Con and, que falla")), v); ok(("avisos" in v["visto"]) == (v["nombre"] == "El que no cambia nada"), v)
# 7
a = A(); p = nuevo("07-puntos"); ok(a.shape == (8, 5) and a["nota"].dtype == float and a["edad"].dtype == np.int64, "tipos"); s = a.sort_values("nota", ascending=False); ok(list(s.index) == [2, 0, 4, 7, 1, 5, 3, 6], "orden")
u = p["notas"] + p["trabajo"]; ok(u["Lucía"] == 9.0 and list(u.index) == sorted(u.index), "casan"); w = p["notas"] + p["premio"]; ok(set(w.index[w.isna()]) == {"Marc", "Aisha"} and w["Pau"] == 5.3, "sin pareja")
ok(a["edad"].max() == 20 and a.sort_values("edad").index[0] == 0 and a.sort_values("edad", kind="stable").index[0] == 0 and (a["edad"] == 17).sum() == 3, "7.2"); ok(pd.DataFrame({"titulo": ["A", "B", "C"], "paginas": [120, 300, 95]})["paginas"].sum() == 515, "7.3"); falla(lambda: a["nombre", "nota"], KeyError)
ok((p["notas"].to_numpy() + p["trabajo"].to_numpy())[0] == 9.5 and p["trabajo"].iloc[0] == p["trabajo"]["Pau"], "7.6"); z = a["nota"].head(3) + a["nota"].tail(6); ok(z.notna().sum() == 1 and z[2] == 18.4, "7.7"); ok(len(a.head()) == 5, "head")
# 8
ok(re.search(r"texto = '''(.*?)'''", carga("08-leer"), re.S)[1] == (R / "datos/notas.csv").read_text(), "mismo archivo"); nuevo("08-leer"); L = lambda **k: pd.read_csv("notas.csv", **k)
ok(L().shape == (6, 1) and L(sep=";").shape == (6, 4), "columnas"); falla(lambda: L(sep=";")["nota"].mean(), TypeError); ok(list(L(sep=";")["cp"])[0] == 8001, "cp")
t = L(sep=";", decimal=",", na_values=["NP"], dtype={"cp": "str"}, parse_dates=["fecha"], dayfirst=True); ok(t["cp"][0] == "08001" and t["fecha"][0] == pd.Timestamp(2026, 2, 3) and t["nota"].mean() == 7.125, "bien leído"); ok(not pd.api.types.is_numeric_dtype(L(sep=";", decimal=",")["nota"]) and not pd.api.types.is_numeric_dtype(L(sep=";", na_values=["NP"])["nota"]), "hacen falta las dos")
falla(lambda: pd.to_datetime(L(sep=";")["fecha"]), ValueError, "14/02/2026"); falla(lambda: pd.read_csv("nada.csv"), FileNotFoundError)
b = A(); b.to_csv("s.csv"); q = pd.read_csv("s.csv"); ok(q.columns[0] == "Unnamed: 0" and "Unnamed: 0" not in q.drop(columns="Unnamed: 0") and list(pd.read_csv("s.csv", index_col=0).columns) == list(b.columns), "8.3"); ok("Lucía;17;Barcelona;2A;8,5" in b.to_csv(index=False, sep=";", decimal=","), "Excel")
tx = pathlib.Path("notas.csv").read_text(encoding="utf-8"); pathlib.Path("v.csv").write_bytes(tx.encode("cp1252")); falla(lambda: pd.read_csv("v.csv", sep=";"), UnicodeDecodeError, "can't decode byte 0xed"); ok(pd.read_csv("v.csv", sep=";", encoding="cp1252")["nombre"][0] == "Lucía" and L(sep=";", encoding="cp1252")["nombre"][0] == "LucÃ\xada", "tildes")
ok(pd.read_csv(io.StringIO("ciudad;lluvia\nGirona;12,4"), sep=";", decimal=",")["lluvia"][0] == 12.4, "8.2"); ok(pd.to_datetime("01/05/2026") == pd.Timestamp(2026, 1, 5) and pd.to_datetime("05/05/2026").month == 5, "8.4"); na = "pais,c\nNamibia,NA\nEspaña,ES"; ok(pd.read_csv(io.StringIO(na))["c"].isna()[0] and pd.read_csv(io.StringIO(na), keep_default_na=False)["c"][0] == "NA", "8.6")
n = pd.Series(["8.5", "NP", "6.0"]); ok(list(n[pd.to_numeric(n, errors="coerce").isna()].unique()) == ["NP"], "8.7"); n = L(sep=";")["nota"].str.replace(",", "."); ok("NP" in list(n[pd.to_numeric(n, errors="coerce").isna()].unique()) and len(L(sep=";", nrows=2, usecols=["nombre", "nota"])) == 2, "8.7 con coma")
# 9
a = A(); o = nuevo("09-orden")["orden"]; ok(list(a[a["nota"] >= 7].index) == [0, 2, 4] and o.loc[0, "nombre"] == "Lucía" and o.iloc[0]["nombre"] == "Aisha" and o.iloc[-1]["nombre"] == "Nora", "loc e iloc"); falla(lambda: o.loc[-1], KeyError)
ok((len(a.loc[0:2]), len(a.iloc[0:2]), len(a.loc[2:5]), len(a.iloc[2:5]), len(a.iloc[-2:])) == (3, 2, 4, 3, 2), "9.3"); ok(list(o.loc[0:1].index) == [0, 4, 7, 1], "de 0 a 1"); ok(list(a.loc[a["edad"] == 18, ["nombre", "ciudad"]]["nombre"]) == ["Marc", "Elena", "Nora"], "9.1"); ok(o.loc[3, "nombre"] == "Pau" and o.iloc[3]["nombre"] == "Iker", "9.2")
b = a[a["grupo"] == "2B"]; falla(lambda: b.loc[0], KeyError, "0"); ok(b.iloc[0]["nombre"] == "Aisha", "9.5"); ok(a.sort_values("nota", ascending=False).iloc[1]["nombre"] == "Lucía", "9.6"); x = a[~a["ciudad"].isin(["Sabadell", "Terrassa"])]; ok(len(x) == 6 and "Elena" in set(x["nombre"]), "9.7"); falla(lambda: a[a["nota"] >= 6 & a["nota"] < 9], (TypeError, ValueError)); ok(a.loc[a["nota"].idxmax(), "nombre"] == "Aisha", "idxmax")
# 10
a = A(); a.drop(columns="edad"); ok("edad" in a, "drop no cambia")
with warnings.catch_warnings(record=True) as W:
    warnings.simplefilter("always"); a[a["nombre"] == "Nora"]["nota"] = 5
ok(a["nota"].isna()[6] and W and (not V3 or W[0].category.__name__ == "ChainedAssignmentError"), "encadenado"); a.loc[a["nombre"] == "Nora", "nota"] = 5; ok(a["nota"][6] == 5, "loc")
if not V3:
    c = A(); c["nota"][c["nombre"] == "Nora"] = 5; ok(c["nota"][6] == 5, "en pandas 2, a veces sí")
a = A(); m = {"Barcelona": "BCN", "Badalona": "BDN"}; ok(a["ciudad"].map(m).isna().sum() == 3 and a["ciudad"].replace(m).isna().sum() == 1 and set(a["ciudad"].dropna()) - set(m) == {"Sabadell", "Terrassa"}, "map y replace")
cut = lambda v, c, d=False: pd.cut(pd.Series(v), c, right=d, labels=["s", "a", "n", "e"]).tolist(); ok(cut([5.0], [0, 5, 7, 9, 10]) == ["a"] and cut([5.0], [0, 5, 7, 9, 10], True) == ["s"] and pd.isna(cut([10.0], [0, 5, 7, 9, 10])[0]) and cut([10.0], [0, 5, 7, 9, 10.1]) == ["e"], "cut")
ok(a["nota"].clip(upper=9).max() == 9 and list(a.drop(3).index) == list(a[a["nombre"] != "Pau"].index) == [0, 1, 2, 4, 5, 6, 7], "10.5"); r = (a["nota"] + 1).clip(upper=a["grupo"].map({"2A": 9, "2B": 10})); ok(r[0] == 9 and r[2] == 10 and round(r[7], 1) == 7.7, "10.6")
s = pd.Series(range(10**6)); v = min(timeit.repeat(lambda: s * 2 + 1, number=1, repeat=5)) * 1000; f = timeit.timeit(lambda: s.apply(lambda x: x * 2 + 1), number=1) * 1000; ok(f / v > 15, (v, f))
# 11
a = A(); n = a["nota"]; ok(a.isna().sum().sum() == 2 and len(a[n == np.nan]) == 0 and len(a.dropna()) == 6 and len(a.dropna(subset=["nota"])) == 7 and (n >= 5).sum() == 6 and (n < 5).sum() == 1 and "Elena" in set(a[a["ciudad"] != "Barcelona"]["nombre"]), "huecos")
x = pd.Series([4, None, 8]); ok((x.sum(), x.mean(), x.count(), x.fillna(0).mean()) == (12, 6, 2, 4), "11.3"); ok(len(a) - (n >= 5).sum() == 2, "11.4"); ok(np.isclose(n.fillna(0).mean(), 5.975) and np.isclose(n.fillna(10).mean(), 7.225), "11.6"); y = (n >= 5).where(n.notna()); ok(pd.isna(y[6]) and y[0] and not y[3], "11.7"); ok(np.isnan(n.to_numpy().mean()), "NumPy no salta")
# 11 · el visualizador hueco.mjs, posición a posición, contra pandas
if "--sin-node" not in sys.argv:
    j = (R / "widgets/hueco.mjs").read_text(); j = j[j.index("const A ="):j.index("function render")]
    s = json.loads(subprocess.run(["node", "-e", j + "const a=A.map(x=>x[1]),b=B.map(x=>x[1]);console.log(JSON.stringify([...Array(101).keys()].map(i=>{const x=i/10,g=[...a,x];return [media(g),media(b),media([...g,...b])]})))"], capture_output=True, text=True).stdout)
    for i, (ma, mb, mt) in enumerate(s):
        c = A(); c.loc[6, "nota"] = i / 10; g = c.groupby("grupo")["nota"].mean(); ok(np.allclose([ma, mb, mt], [g["2A"], g["2B"], c["nota"].mean()]) and (g["2A"] - g["2B"] > 1e-9) == (i > 46), ("hueco", i))
print(f"pandas {pd.__version__} · cuenta {v:.1f} ms, apply {f:.0f} ms · bien {bien} MAL: {mal}"); sys.exit(bool(mal))
