#!/usr/bin/env python3
"""Baja el motor del taller (Pyodide con pandas) a la carpeta que se le diga y comprueba la huella de cada paquete.

    python3 herramientas/motor.py _build/html/pyodide
"""
import hashlib, json, pathlib, sys, urllib.request
VERSION, PIDE = "314.0.7", ["pandas"]          # la versión es la misma que en widgets/taller.mjs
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
print(", ".join(f"{n} {P[n]['version']}" for n in sorted(van)), "·", sum(f.stat().st_size for f in sal.iterdir()) // 2**20, "MB")
