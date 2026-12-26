"""Lo que afirman los capítulos 25 y 26: los ejemplos con su salida, el texto y el solucionario.

    MPLBACKEND=agg python3 comprobaciones/25.py
"""
import contextlib, io, json, os, pathlib, re, subprocess, sys, tempfile, textwrap, warnings, zipfile
import numpy as np, pandas as pd
RAIZ = pathlib.Path(__file__).resolve().parent.parent; os.environ["MPLBACKEND"] = "agg"
bien = mal = 0
def ok(que, a, b=True):
    global bien, mal
    if a == b: bien += 1
    else: mal += 1; print("MAL", que, repr(a), "≠", repr(b))
def carga(n):
    ns = {}; [exec((RAIZ / f"programas/{x}.py").read_text(), ns) for x in n.split("+")]; return ns
def corre(c, ns):
    s = io.StringIO()
    with contextlib.redirect_stdout(s):
        try: exec(c, ns)
        except Exception as e: s.write(f"{type(e).__name__}: {e}")
    return "\n".join(l.rstrip() for l in s.getvalue().rstrip().split("\n"))
def ejemplos(cap, ns):
    t = (RAIZ / f"capitulos/{cap}.md").read_text().split("## Solucionario")[0]; n = 0
    for c, s in re.findall(r"```python\n((?:(?!```).)*?)\n```\n\n```text\n(.*?)\n```", t, re.S): n += 1; ok(f"{cap} ejemplo {n}", corre(c, ns), s.rstrip())
    return n
def solucion(cap, trozo):
    t = (RAIZ / f"capitulos/{cap}.md").read_text().split("## Solucionario")[1]
    return next(textwrap.dedent(c) for c in re.findall(r"```python\n(.*?)\n *```", t, re.S) if trozo in c)
warnings.simplefilter("error"); os.chdir(tempfile.mkdtemp())

# ── 25
n = carga("25-entrada+25-informe"); n["__name__"] = "x"; ok("25 cuántos ejemplos", ejemplos("25-informe", n), 4)
j, r, rev = n["junta"], n["resume"], n["revisa"]; a, b = j("trimestre-1"), j("trimestre-2")
ok("25 uno limpio", rev(a), []); ok("25 dos", len(rev(b)), 3); m1, m2 = r(a), r(b)
ok("25 grita", m2.loc["2A", "física"], 22.9); ok("25 susurra", m2.loc["2B", "mates"], 5.5)
s = b[b["nota"] < 5]; ok("25 Pau, cuatro", (s["nombre"] == "Pau").sum(), 4); ok("25 Pau, dos", (s.drop_duplicates()["nombre"] == "Pau").sum(), 2)
txt = (RAIZ / "capitulos/25-informe.md").read_text()
corrige = json.loads('"' + re.search(r'"nombre": "Corregirlo y repetir", "codigo": "(.*?)", "visto"', txt)[1] + '"')
sale = corre(corrige, n); ok("25 corregido", sale, "trimestre-2: hecho. 38 notas, en informe-trimestre-2.xlsx")
c = j("trimestre-2"); ok("25 corregido, sin pegas", rev(c), []); m2b = r(c); ok("25 baja en todo", bool((m2.loc["2B"].dropna() < m2b.loc["2B"]).all()))
d = (m2b - m1).round(2); ok("25.5", (d.stack().idxmax(), round(d.stack().max(), 2)), (("2A", "física"), 1.0)); ok("25.5 código", eval(solucion("25-informe", "round(2)"), n).equals(d))
ns = dict(n, notas=a[~a["nombre"].isin(["Iker"])], pegas=[]); exec(solucion("25-informe", "nunique"), ns); ok("25.2", ns["pegas"], ["2B: solo hay 3 alumnos"])
ns = dict(n, notas=a[a["grupo"] != "2C"], pegas=[]); exec(solucion("25-informe", "GRUPOS"), ns); ok("25.6", ns["pegas"], ["2C: no ha llegado el archivo"])
ok("25.7", [7 + .25 * k < 2 * k for k in (3, 4, 5)], [False, False, True])
import openpyxl
l = openpyxl.load_workbook("informe-trimestre-2.xlsx"); ok("25 hojas", l.sheetnames, ["resumen", "suspensos", "sin nota"]); ok("25 imagen", len(l["resumen"]._images), 1)
ok("25 sin nota", [f for f in l["sin nota"].iter_rows(min_row=2, values_only=True)], [("2C", "Noa", "mates")])

# ── 26
os.chdir(tempfile.mkdtemp()); n = carga("26-entrada+26-pendulo"); ok("26 cuántos ejemplos", ejemplos("26-laboratorio", n), 5)
buenas, malas = n["limpia"](n["lee"]("pendulo.csv")); R = n["resume"](buenas); x = n["ajusta"](R); T65 = R.loc[3, "T"]
ok("26 apartada", malas[["hilo", "crono", "t10"]].values.tolist(), [[65, "t3", 14.75]]); resto = buenas[buenas["hilo"] == 65]["t10"]; ok("26 1.7 s", round(resto.mean() - 14.75, 1), 1.7); ok("26 algo más de 1.6", 1.6 < T65 < 1.7)
ok("26 media duda", .4 < abs(9.80 - x["g"]) / x["dg"] < .6); ok("26 9.80 en Barcelona", round(9.780327 * (1 + .0053024 * np.sin(np.radians(41.4))**2 - .0000058 * np.sin(np.radians(82.8))**2), 2), 9.80); ok("26 falta un 4 %", round((1 - 9.39 / 9.80) * 100), 4)
G = (4 * np.pi**2 * R["L"] / R["T"]**2); ok("26.3", (round(G.mean(), 2), round(G.iloc[0], 2), round(G.iloc[-1], 2)), (9.40, 8.98, 9.61)); ok("26.3 suben", bool(G.is_monotonic_increasing)); ok("26.3 duda", round(G.std() / 6**.5, 2), .09)
y = n["ajusta"](n["resume"](n["lee"]("pendulo.csv"))); ok("26.5", (round(y["g"], 2), round(y["dg"], 2)), (9.91, 0.20)); ok("26.5 veces", 4 < y["dg"] / x["dg"] < 5); ok("26.5 márgenes", 9.71 < 9.72 and 10.1 < 9.91 + .2)
ok("26.6", corre(solucion("26-laboratorio", "0.018"), n), "9.79 0.02")
from scipy import optimize
(p, _), _ = optimize.curve_fit(n["recta"], R["L"], R["T2"]); ok("26.7", round(4 * np.pi**2 / p, 2), 9.79)
ok("26 papel de cifras", round((.04**2 + .05**2)**.5, 2), .06); ok("26.2", (.2 / 10, .2 / 4**.5), (.02, .1))

# ── los programas, tal como se descargan
for z, orden, espera in (("informe", ["informe.py", "trimestre-1"], "trimestre-1: hecho. 38 notas, en informe-trimestre-1.xlsx"), ("informe", ["informe.py", "trimestre-2"], "2C: no cuadran las materias"), ("pendulo", ["pendulo.py"], "g = 9.78 ± 0.04 m/s²")):
    d = tempfile.mkdtemp(); zipfile.ZipFile(RAIZ / f"datos/web/{z}.zip").extractall(d); p = subprocess.run([sys.executable, *orden], cwd=f"{d}/{z}", capture_output=True, text=True); ok(f"zip {orden}", (p.returncode, espera in p.stdout, p.stderr), (0, True, ""))
ok("los .zip están al día", subprocess.run([sys.executable, str(RAIZ / "herramientas/proyectos.py"), "--mira"], capture_output=True).returncode, 0)
print("bien", bien, "MAL:", mal)
