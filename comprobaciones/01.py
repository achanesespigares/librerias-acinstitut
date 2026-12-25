#!/usr/bin/env python3
"""Los dos programas del capítulo 1 y las afirmaciones del 1 y el 2 que se pueden ejecutar. Vale con pandas 2 y con pandas 3."""
import json, pathlib, re, subprocess, sys
import pandas as pd
R = pathlib.Path(__file__).resolve().parent.parent; bien = mal = 0
def ok(c, q):
    global bien, mal
    if c: bien += 1
    else: mal += 1; print("MAL", q)
def corre(n):
    r = subprocess.run([sys.executable, str(R / f"programas/{n}.py")], capture_output=True, text=True); return r.returncode, r.stdout.strip(), r.stderr.strip().split("\n")[-1]
tres = int(pd.__version__.split(".")[0]) >= 3; v, n = corre("01-viejo"), corre("01-nuevo")
ok(v[:2] == (0, "4.5" if tres else "5.0"), v); ok(n[:2] == (0, "23.0") if tres else n[0] and "AttributeError" in n[2] and "'col'" in n[2], n)
t1, t2 = ((R / f"capitulos/{f}.md").read_text() for f in ("01-instalar", "02-elegir"))
M = json.loads(re.search(r"carpetas\.mjs\n(\{.*\})\n", t1)[1])["modos"]
for m in M:
    for p in m["pasos"]:
        for q, bueno in (("nuevo", "3"), ("viejo", "2")):
            x = p.get(q)
            if x and x.get("va"): ok((x["va"] == "bien") == (x.get("v", p.get("comun"))[0] == bueno), (m["nombre"], p["orden"], q))
        ok("comun" in p or p["texto"], p["orden"])
t = pd.DataFrame({"nota": [4.5, 7.0]}); t.loc[0, "nota"] = 5; ok(t["nota"][0] == 5, "loc")
E = json.loads(re.search(r"elige\.mjs\n(\{.*\})\n", t2)[1])["casos"]; ok(len(E) == 7 and all(0 <= c["bien"] < len(c["opciones"]) for c in E), "casos")
L = json.loads(re.search(r"taller\.mjs\n(\{.*\})\n", t2)[1])["ejemplos"]; ok(L[0]["visto"]["dicho"] == "6.83 6.7\n" and L[2]["visto"]["valor"]["texto"] == "144", "taller")
for f, s in (("01", t1), ("02", t2)):
    e, r = s.split("## Ejercicios")[1].split("## Solucionario"); ok(re.findall(r"^(\d)\. ", e, re.M) == re.findall(r"^(\d)\. ", r, re.M) == list("1234567"), f"numeración {f}")
print(f"pandas {pd.__version__} · bien {bien} MAL: {mal}"); sys.exit(bool(mal))
