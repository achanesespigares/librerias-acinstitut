"""Los dos proyectos de la Parte VII.

cadena.mjs · qué sale de cada paso del informe, con cada carpeta, con revisión y sin ella.
residuos.mjs · la misma recta ajustada de cuatro maneras, y lo que falla cada punto.
python3 herramientas/proyectos.py · hace datos/web/{informe,pendulo}.zip con los programas y los archivos de entrada
"""
import io, pathlib, runpy, sys, tempfile, os, zipfile
RAIZ = pathlib.Path(__file__).resolve().parent.parent


def arregla(notas):
    """El segundo trimestre, como tendría que haber llegado."""
    n = notas.copy(); n.loc[n["nota"] == 85, "nota"] = 8.5; n["materia"] = n["materia"].replace("fisica", "física")
    return n.drop_duplicates(ignore_index=True)


def cadena(c, nuevo, mira, figuras):
    import matplotlib.pyplot as plt, openpyxl
    ns = nuevo(); P = pathlib.Path; corta = lambda t, k=6: {**mira(t.head(k)), "total": len(t)}
    for x in c["casos"]:
        plt.close("all"); f = x["carpeta"]; notas = ns["junta"](f); pegas = ns["revisa"](notas)
        x["archivos"] = [[a.name, a.read_text(encoding="utf-8").strip()] for a in sorted(P(f).glob("*.csv"))]
        x["notas"], x["pegas"] = corta(notas), pegas
        x["para"] = bool(pegas) and x["revisa"]
        if x["para"]: continue
        medias = ns["resume"](notas); x["medias"] = mira(medias)
        bien = ns["resume"](arregla(notas)); x["bien"] = []
        for g in medias.index:
            for m in medias.columns:
                v, b = medias.loc[g, m], bien.loc[g, m] if m in bien.columns else None
                if b is None: iguales = v != v
                else: iguales = v == b
                if not iguales: x["bien"].append([str(g), m, "" if b is None else f"{b:.2f}"])
        ns["dibuja"](medias, "medias.png"); x["figura"] = figuras(1)[0]
        ns["escribe"](medias, notas, "medias.png", "sale.xlsx"); libro = openpyxl.load_workbook("sale.xlsx"); assert len(libro["resumen"]._images) == 1
        x["hojas"] = [[h.title, [["" if v is None else str(v) for v in fila] for fila in h.iter_rows(values_only=True)]] for h in libro.worksheets]
    plt.close("all")


def residuos(c, nuevo, mira, figuras):
    import numpy as np
    from scipy import optimize
    ns = nuevo(); todas = ns["lee"]("pendulo.csv"); buenas, malas = ns["limpia"](todas); assert len(malas) == 1
    for x in c["casos"]:
        r = ns["resume"](buenas if x["limpia"] else todas); y, dy = (r["T"], r["dT"]) if x["eje"] == "T" else (r["T2"], r["dT2"])
        if x.get("cero"): (a,), cov = optimize.curve_fit(lambda L, a: a * L, r["L"], y, sigma=dy, absolute_sigma=True); b = 0.0
        else: (a, b), cov = optimize.curve_fit(ns["recta"], r["L"], y, sigma=dy, absolute_sigma=True)
        x["puntos"] = [[float(p), round(float(q), 4), round(float(d), 4)] for p, q, d in zip(r["L"], y, dy)]; x["recta"] = [round(float(a), 4), round(float(b), 4)]
        x["fallos"] = [round(float((q - a * p - b) / d), 2) for p, q, d in zip(r["L"], y, dy)]
        if x["eje"] != "T": g = 4 * np.pi ** 2 / a; x["g"] = [f"{g:.2f}", f"{g * cov[0, 0] ** .5 / a:.2f}"]


ZIPS = {"informe": ("25-entrada", "25-informe", "informe.py", "Cómo se usa:\n\n    python informe.py trimestre-1\n    python informe.py trimestre-2\n\nHacen falta pandas, matplotlib, openpyxl y pillow.\nEl segundo trimestre trae tres fallos puestos adrede. Las notas y los nombres son inventados.\n"),
        "pendulo": ("26-entrada", "26-pendulo", "pendulo.py", "Cómo se usa:\n\n    python pendulo.py\n\nHacen falta pandas, scipy y matplotlib.\nLas medidas son inventadas. Cambia las de pendulo.csv por las tuyas.\n")}


def zips(escribe=True):
    cambia = 0
    for n, (entrada, prog, nombre, leeme) in ZIPS.items():
        with tempfile.TemporaryDirectory() as t:
            antes = os.getcwd(); os.chdir(t); runpy.run_path(str(RAIZ / f"programas/{entrada}.py")); F = {str(p): p.read_bytes() for p in sorted(pathlib.Path(".").rglob("*")) if p.is_file()}; os.chdir(antes)
        F[nombre] = (RAIZ / f"programas/{prog}.py").read_bytes(); F["LEEME.txt"] = leeme.encode(); s = io.BytesIO()
        with zipfile.ZipFile(s, "w", zipfile.ZIP_DEFLATED) as z:
            for f in sorted(F):
                i = zipfile.ZipInfo(f"{n}/{f}", (2026, 12, 26, 0, 0, 0)); i.external_attr = 0o644 << 16; i.compress_type = zipfile.ZIP_DEFLATED; z.writestr(i, F[f])
        d = RAIZ / f"datos/web/{n}.zip"
        igual = d.exists() and {i.filename: zipfile.ZipFile(d).read(i) for i in zipfile.ZipFile(d).infolist()} == {f"{n}/{k}": v for k, v in F.items()}
        if not igual:
            cambia += 1; print(("hecho: " if escribe else "HA CAMBIADO: ") + d.name)
            if escribe: d.write_bytes(s.getvalue())
    return cambia


if __name__ == "__main__": sys.exit(1 if zips("--mira" not in sys.argv) and "--mira" in sys.argv else 0)
