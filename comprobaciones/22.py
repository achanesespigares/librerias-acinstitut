#!/usr/bin/env python3
"""Lo que afirman los capítulos 22, 23 y 24 (texto y solucionario), ejecutado. Las peticiones las contesta un servidor local.

    pip install pandas==3.1.2 requests==2.34.2 openpyxl==3.1.5 polars==2.2.0 duckdb==2.0.1 pyarrow && python3 comprobaciones/22.py
"""
import contextlib, io, json, os, pathlib, re, sys, tempfile, warnings, zipfile
warnings.simplefilter("ignore")
RAIZ = pathlib.Path(__file__).resolve().parent.parent; sys.path.insert(0, str(RAIZ / "herramientas"))
import fuera; fuera.enchufa(); fuera.Servidor.protocol_version = "HTTP/1.0"
import duckdb, openpyxl, pandas as pd, polars as pl, requests
os.chdir(tempfile.mkdtemp()); bien = mal = 0; SOL = []
def ok(q, v, e=True):
    global bien, mal
    if v == e: bien += 1
    else: mal += 1; print("MAL", q, repr(v), "≠", repr(e))
def datos(n):
    ns = {}; exec((RAIZ / f"programas/{n}.py").read_text().split("\nprint")[0], ns); return ns
def falla(f, *t):
    try: f(); return "no falla"
    except Exception as e: return type(e).__name__

for cap, prog in (("22-internet", "22-internet"), ("23-excel", "23-notas"), ("24-polars-duckdb", "24-ventas")):
    t = (RAIZ / f"capitulos/{cap}.md").read_text(); ns = datos(prog); n = 0
    for m in re.finditer(r"^( *)```python\n(.*?)^\1```\n(?:\n```text\n(.*?)```)?", t, re.S | re.M):
        cod = "\n".join(l[len(m[1]):] for l in m[2].split("\n")); s = io.StringIO(); n += 1
        if "date.nager.at" in cod: continue                               # un servicio ajeno: se mira aparte
        try:
            with contextlib.redirect_stdout(s): exec(cod, ns)
        except Exception as e: s.write(f"{type(e).__name__}: " + str(e).split("\n")[0])
        ok(cap + " " + cod[:60], s.getvalue().rstrip() if m[3] is not None else "Error: " in s.getvalue(), m[3].rstrip() if m[3] is not None else False)
        if m.start() > t.index("## Solucionario") and s.getvalue(): SOL.append(s.getvalue().split())
    x = re.findall(r"^(\d)\. ", t.split("## Ejercicios")[1].split("## Solucionario")[0], re.M); ok(cap + " numeración", x == re.findall(r"^(\d)\. ", t.split("## Solucionario")[1], re.M) and len(x) == 7)
ok("solucionarios", SOL, [["7.25"]])

W = datos("22-internet")["WEB"]; d = requests.get(W + "/clase.json", timeout=5).json()
ok("22.2", pd.json_normalize(d["alumnos"]).groupby("grupo")["notas.mates"].mean().tolist(), [7.0, 6.75])
ok("22.4", pd.DataFrame(requests.get(W + "/notas-1.json", timeout=5).json()["datos"])["nota"].mean(), 8.0)
ok("22 el 404 no para", requests.get(W + "/clse.json", timeout=5).status_code, 404); ok("22 sin https", falla(lambda: requests.get("ejemplo.org/x", timeout=5)), "MissingSchema")
ok("22 sin timeout espera", requests.get.__defaults__ is not None and requests.Session().request.__defaults__ is not None)

n = datos("23-notas")["notas"]; n.to_excel("a.xlsx", index=False); ok("23 comprimido", zipfile.is_zipfile("a.xlsx"))
ok("23.5", (round(n["nota"].mean(), 2), round(n["nota"].fillna(0).mean(), 2)), (6.99, 5.59)); ok("23.1", (f"{6.96:.1f}", round(6.96 * 10, 1)), ("7.0", 69.6))
ok("23 nombres", (falla(lambda: n.to_excel("b.xlsx", sheet_name="1º ESO / A")), falla(lambda: n.to_excel("b.xlsx", sheet_name="x" * 32)), falla(lambda: n.to_excel("b.xlsx", sheet_name="x" * 31))), ("ValueError", "no falla", "no falla"))
ok("23 filas", falla(lambda: pd.DataFrame({"a": range(1_048_576)}).to_excel("c.xlsx", index=False)), "ValueError")
ok("23 zona", falla(lambda: pd.DataFrame({"a": [pd.Timestamp("2026-01-01", tz="UTC")]}).to_excel("d.xlsx")), "ValueError"); s = pd.Series([pd.Timestamp("2026-01-01", tz="UTC")]); pd.DataFrame({"a": s.dt.tz_localize(None)}).to_excel("d.xlsx")
with pd.ExcelWriter("e.xlsx") as w: n.to_excel(w, sheet_name="notas"); n.to_excel(w, sheet_name="otra")
with pd.ExcelWriter("e.xlsx", mode="a", if_sheet_exists="replace") as w: n.head(1).to_excel(w, sheet_name="notas")
ok("23 añadir", sorted((k, len(v)) for k, v in pd.read_excel("e.xlsx", sheet_name=None).items()), [("notas", 1), ("otra", 5)])
ok("23 anchos", [round(v.width) for v in openpyxl.load_workbook("ancho.xlsx").active.column_dimensions.values()][:2], [17, 7]); n.to_csv("f.csv", index=False, sep=";", decimal=",", encoding="utf-8-sig"); ok("23 marca", open("f.csv", "rb").read(3), b"\xef\xbb\xbf")

D = datos("24-ventas"); v, t = D["ventas"], D["tabla"]
ok("24.1", (int(v[v["tienda"] == "Horta"]["unidades"].sum()), t.filter(pl.col("tienda") == "Horta")["unidades"].sum(), int(duckdb.sql("select sum(unidades) from v where tienda = 'Horta'").fetchall()[0][0])), (25, 25, 25))
m = [x["unidades"].mean() for x in pd.read_csv("ventas.csv", chunksize=3)]; ok("24.4", round(sum(m) / len(m), 2), 7.17); ok("24 sin asignar", falla(lambda: t.__setitem__("importe", 0)), "TypeError")
ok("24 perezoso", type(pl.scan_csv("ventas.csv")).__name__, "LazyFrame"); v.to_parquet("v-1.parquet"); t.write_parquet("v-2.parquet"); ok("24 varios", duckdb.sql("select count(*) from 'v-*.parquet'").fetchall()[0][0], 16)
ok("24 ida y vuelta", (type(t.to_pandas()).__module__.split(".")[0], type(pl.from_pandas(v)).__name__), ("pandas", "DataFrame")); ok("24 fill_nan", pl.Series([1.0, float("nan")]).fill_nan(None).mean(), 1.0)
with warnings.catch_warnings(record=True) as w: warnings.simplefilter("always"); n.to_excel("b.xlsx", sheet_name="x" * 32)
ok("23 avisa", any("31 characters" in str(x.message) for x in w)); ok("24 fetchone", falla(lambda: duckdb.sql("select 1").fetchone()), "AttributeError")
ok("24 euros", float((v["unidades"] * v["precio"]).sum()), 450.0)
print("bien", bien, "MAL:", mal); raise SystemExit(bool(mal))
