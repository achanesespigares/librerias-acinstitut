#!/usr/bin/env python3
"""Capítulos 13 a 15: cada bloque de código con su salida, las escenas, el solucionario y lo que dice el texto, ejecutado con pandas."""
import contextlib, io, json, pathlib, re, sys, warnings
import numpy as np, pandas as pd
R = pathlib.Path(__file__).resolve().parent.parent; bien = mal = 0; warnings.simplefilter("ignore")
def ok(c, q):
    global bien, mal
    if c: bien += 1
    else: mal += 1; print("MAL", q)
def falla(f, e, trozo=""):
    try: f()
    except e as x: ok(trozo in str(x), str(x))
    else: ok(False, ("no falla", e))
def nuevo(*n):
    d = {"np": np}
    for p in n: exec((R / f"programas/{p}.py").read_text().split("\nprint")[0], d)
    return d
F = {"13": ("13-juntar", ("13-juntar",), 7), "14": ("14-ancha-larga", ("12-agrupar", "14-boletin"), 7), "15": ("15-fechas", ("15-clases",), 7)}
for k, (f, pr, ne) in F.items():
    t = (R / f"capitulos/{f}.md").read_text(); n = 0
    for cod, sal in re.findall(r"```python\n((?:(?!```).)*)```\n\n```text\n((?:(?!```).)*)```", t.split("## Ejercicios")[0], re.S):
        d = nuevo(*pr); o = io.StringIO(); n += 1; m = re.match(r"(\w+Error): (.*)", sal)
        if m:
            try: exec(cod, d); ok(False, cod)
            except Exception as e: ok(type(e).__name__ == m[1] and str(e).splitlines()[0] == m[2], str(e))
            continue
        with contextlib.redirect_stdout(o): exec(cod, d)
        ok(o.getvalue().rstrip() == sal.rstrip(), (k, cod[:60], o.getvalue()))
    ok(n >= {"13": 6, "14": 4, "15": 5}[k], (k, n, "bloques")); ne = 6 if k == "15" else 7
    e, r = t.split("## Ejercicios")[1].split("## Solucionario"); x = re.findall(r"^(\d)\. ", e, re.M); ok(x == re.findall(r"^(\d)\. ", r, re.M) == [str(i + 1) for i in range(ne)], (k, "numeración"))
    for c in re.findall(r"widgets/tabla\.mjs\n(\{.*\})\n", t):
        for v in json.loads(c)["variantes"]: ok(len(v["escenas"]) == len(v["pide"]) >= 2, v["codigo"])
    for c in re.findall(r"taller\.mjs\n(\{.*\})\n", t):
        for v in json.loads(c)["ejemplos"]: ok(("error" in v["visto"]) == (v["nombre"] == "Que avise si hay repetidos") and "avisos" not in v["visto"], v)
# 13
d = nuevo("13-juntar"); a, g, p = d["alumnos"], d["grupos"], d["pagos"]
ok([len(a.merge(p, on="nombre", how=h)) for h in ("inner", "left", "right", "outer")] == [4, 6, 5, 7], "filas"); ok("Inés" not in set(a.merge(g, on="grupo")["tutor"]), "2C"); ok(set(a[~a["nombre"].isin(p["nombre"])]["nombre"]) == {"Marc", "Elena"}, "no han pagado")
au = pd.DataFrame({"grupo": ["2A", "2B"], "aula": [12, 14]}); ok(len(a.merge(au, on="grupo", how="left", validate="many_to_one")) == 5, "13.1"); x, y = pd.DataFrame({"k": [1, 2, 3]}), pd.DataFrame({"k": [2, 2, 3, 4], "v": 1}); ok([len(x.merge(y, on="k", how=h)) for h in ("inner", "left", "outer")] == [3, 4, 5], "13.2")
falla(lambda: pd.DataFrame({"i": ["1"]}).merge(pd.DataFrame({"i": [1]}), on="i"), ValueError); falla(lambda: a.merge(g.rename(columns={"grupo": "clase"}), on="grupo"), KeyError); ok(len(a.merge(g.rename(columns={"grupo": "clase"}), left_on="grupo", right_on="clase")) == 5, "left_on"); ok(len(a.merge(p.assign(nombre=p["nombre"] + " "), on="nombre")) == 0, "espacio")
z = g.assign(nota=1); ok({"nota_x", "nota_y"} <= set(a.merge(z, on="grupo")) and {"nota", "nota_examen"} <= set(a.merge(z, on="grupo", suffixes=("", "_examen"))), "sufijos"); nn = pd.DataFrame({"nombre": ["Leo"], "grupo": ["2B"], "Nota": [7.0]}); c = pd.concat([a, nn], ignore_index=True); ok(c["Nota"].isna().sum() == 5 and c["nota"].isna().sum() == 1, "Nota y nota"); ok(list(pd.concat([a, a.head(2)]).loc[0, "nombre"]) == ["Lucía", "Lucía"], "dos ceros")
w = a.assign(centro=["C1", "C2", "C1", "C2", "C1"]); q = pd.DataFrame({"centro": ["C1", "C2"], "grupo": ["2A", "2A"], "t": [1, 2]}); ok(len(w.merge(q, on="grupo")) == 6 and list(w.merge(q, on=["centro", "grupo"])["t"]) == [1, 2, 1], "13.6"); ok(list(p.loc[p["nombre"].duplicated(keep=False), "nombre"].unique()) == ["Lucía"], "13.7")
# 14
d = nuevo("14-boletin"); b, n = d["boletin"], d["notas"]; ok(len(n) == 9 and sorted(map(tuple, n.pivot(index="nombre", columns="materia", values="nota").reset_index()[["nombre", "mates", "física", "lengua"]].to_numpy())) == sorted(map(tuple, b.to_numpy())), "ida y vuelta"); an = pd.DataFrame({"nombre": range(20), **{f"m{i}": 1 for i in range(6)}}); ok(an.melt(id_vars="nombre").shape == (120, 3), "14.1")
v = pd.DataFrame({"tienda": ["A"], "enero": [1], "febrero": [2], "marzo": [3]}).melt(id_vars="tienda", var_name="mes", value_name="euros"); ok(list(v.columns) == ["tienda", "mes", "euros"] and sorted(v["mes"])[0] == "enero" and sorted(["enero", "febrero", "marzo", "abril"])[0] == "abril", "14.2")
al = nuevo("12-agrupar")["alumnos"]; r = al.pivot_table(index="ciudad", columns="grupo", values="edad"); ok(r.loc["Barcelona", "2A"] == 17.5 and np.isnan(r.loc["Sabadell", "2A"]), "14.5"); ok(round(al.dropna()["nota"].mean(), 2) == 6.78 and pd.crosstab(al["ciudad"], al["grupo"]).to_numpy().sum() == 7, "All")
m = n.drop(4); ok(m[m["materia"] == "física"]["nota"].count() == 2 and m.pivot(index="nombre", columns="materia", values="nota").isna().sum().sum() == 1, "14.6"); u = pd.concat([n, pd.DataFrame({"nombre": ["Marc"], "materia": ["física"], "nota": [6]})]); ok(u.pivot_table(index="nombre", columns="materia", values="nota").loc["Marc", "física"] == 5.5, "14.4")
t = pd.DataFrame({"tienda": ["A", "B"], "2025_kg": [1, 2], "2025_euros": [3, 4], "2026_kg": [5, 6], "2026_euros": [7, 8]}); l = t.melt(id_vars="tienda"); l[["año", "que"]] = l["variable"].str.split("_", expand=True); r = l.pivot(index=["tienda", "año"], columns="que", values="value").reset_index(); ok(set(r.columns) == {"tienda", "año", "kg", "euros"} and len(r) == 4 and r.loc[1, "kg"] == 5, "14.7")
# 15
c = nuevo("15-clases")["clases"]; ok(list(c.sort_values("fecha").index)[1] == 5 and list(c.sort_values("fecha").index)[0] == 1, "texto"); s = c.resample("W", on="dia")["horas"].sum(); ok(s["2026-03-29"] == 0 and len(s) == 7 and round(s.mean(), 2) == 1.57 and round(s[s > 0].mean(), 2) == 1.83 and all(i.day_name() == "Sunday" for i in s.index), "semanas"); G = c.groupby(c["dia"].dt.to_period("W"))["horas"].sum(); ok(len(G) == 6 and round(G.mean(), 2) == 1.83, "15.4")
ok(list(c.resample("ME", on="dia")["horas"].sum().index.day) == [28, 31, 30], "ME"); lu = c[c["dia"].dt.day_of_week == 0]; ok(len(lu) == 4 and lu["horas"].sum() == 6, "15.2"); ok(len(c[c["dia"] >= "2026-03-10"]) == 3, "15.3"); ok(pd.to_datetime("2026-12-26", format="%Y-%m-%d") == pd.to_datetime("26/12/26", format="%d/%m/%y"), "15.1"); falla(lambda: pd.to_datetime("2026-03-01", format="%d/%m/%Y"), ValueError)
e = pd.Timestamp("2026-01-31"); f = [e + pd.DateOffset(months=k) for k in range(4)]; ok([(x.month, x.day) for x in f] == [(1, 31), (2, 28), (3, 31), (4, 30)] and (f[1] + pd.DateOffset(months=1)).day == 28, "15.5"); na, h = pd.Timestamp("2008-12-26"), pd.Timestamp("2026-12-25"); ok(h.year - na.year - ((h.month, h.day) < (na.month, na.day)) == 17, "15.6")
i = pd.Timestamp("2026-03-29 01:30", tz="Europe/Madrid") + pd.Timedelta(hours=1); ok((i.hour, i.minute) == (3, 30), "cambio de hora"); ok(pd.Timestamp(0) == pd.Timestamp("1970-01-01"), "1970"); falla(lambda: c["dia"] + c["dia"], TypeError)
print(f"pandas {pd.__version__} · bien {bien} MAL: {mal}"); sys.exit(bool(mal))
