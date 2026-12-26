#!/usr/bin/env python3
"""Baja el motor del taller (Pyodide con pandas y las demás librerías, y desde PyPI las que faltan) a la carpeta que se le diga y comprueba la huella de cada paquete.

    python3 herramientas/motor.py _build/html/pyodide
"""
import hashlib, json, pathlib, re, sys, urllib.request
VERSION, PIDE = "314.0.7", ["pandas", "matplotlib", "sympy", "scipy", "scikit-learn", "requests", "polars", "duckdb"]          # la versión es la misma que en widgets/taller.mjs
BASE = f"https://cdn.jsdelivr.net/pyodide/v{VERSION}/full/"
sal = pathlib.Path(sys.argv[1]); sal.mkdir(parents=True, exist_ok=True)
def baja(n):
    d = urllib.request.urlopen(BASE + n, timeout=120).read(); (sal / n).write_bytes(d); return d
for n in ("pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip"): baja(n)
P = json.loads(baja("pyodide-lock.json"))["packages"]; van = set()
def sigue(n):
    if n in van: return
    van.add(n)
    for x in P[n]["depends"]: sigue(x)
for n in PIDE: sigue(n)
for n in sorted(van):
    assert hashlib.sha256(baja(P[n]["file_name"])).hexdigest() == P[n]["sha256"], n
# No vienen en Pyodide: son Python puro y se cogen de PyPI. Las direcciones son las mismas que en widgets/taller.mjs.
HUELLAS = {"seaborn": "636f8336facf092165e27924f223d3c62ca560b1f2bb5dff7ab7fad265361987",
           "et_xmlfile": "7a91720bc756843502c3b7504c77b8fe44217c85c537d85037f0f536151b2caa",
           "openpyxl": "5282c12b107bffeef825f4617dc029afaf41d0ea60823bbb665ef3079dc79de2"}
T = (pathlib.Path(__file__).resolve().parent.parent / "widgets/taller.mjs").read_text()
for n, h in HUELLAS.items():
    u = re.search(rf'  {n}: "(https://files.pythonhosted.org/.*?)"', T)[1]; d = urllib.request.urlopen(u, timeout=120).read()
    assert hashlib.sha256(d).hexdigest() == h, n
    (sal / u.split("/")[-1]).write_bytes(d)
print(", ".join(f"{n} {P[n]['version']}" for n in sorted(van)), "·", sum(f.stat().st_size for f in sal.iterdir()) // 2**20, "MB")
