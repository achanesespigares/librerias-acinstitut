"""Lo que se guarda para los visualizadores de los capítulos 22, 23 y 24.

viaje.mjs · la petición, lo que vuelve y lo que dice requests. Contesta un servidor de verdad, que se enciende aquí mismo.
aplana.mjs · un JSON y la tabla que sale de él, con la línea de donde viene cada celda.
hoja.mjs · la hoja de Excel después de cada paso, leída del archivo que ha escrito openpyxl.
tres.mjs · la misma pregunta con pandas, Polars y DuckDB. Si no contestan lo mismo, falla.
plan.mjs · qué trozos de un Parquet hace falta leer para cada pregunta, y cuánto ocupan.
"""
import http.server, json, pathlib, threading, time
import numpy as np
import pandas as pd
import requests
from requests.adapters import HTTPAdapter
WEB = "https://librerias.antonychanes.com"
DATOS = pathlib.Path(__file__).resolve().parent.parent / "datos/web"
PUERTO = None


class Servidor(http.server.BaseHTTPRequestHandler):
    server_version, sys_version = "libro", ""
    def log_message(self, *a): pass
    def do_GET(self):
        ruta = self.path.split("?")[0]; f = DATOS / ruta.split("/")[-1]; extra = {}
        if ruta == "/lento": time.sleep(1.5)
        if ruta.startswith("/datos/") and f.is_file(): c, t, d = 200, "application/json; charset=utf-8", f.read_bytes()
        elif ruta == "/privado": c, t, d = 200, "text/html; charset=utf-8", "<!doctype html>\n<title>Inicia sesión</title>\n<h1>Escribe tu usuario</h1>".encode()
        elif ruta == "/muchas": c, t, d, extra = 429, "application/json; charset=utf-8", '{"error": "Demasiadas peticiones"}'.encode(), {"Retry-After": "60"}
        else: c, t, d = 404, "text/html; charset=utf-8", "<!doctype html>\n<title>404</title>\n<h1>No existe</h1>".encode()
        try:
            self.send_response(c); self.send_header("Content-Type", t)
            for k, v in extra.items(): self.send_header(k, v)
            self.send_header("Content-Length", str(len(d))); self.end_headers(); self.wfile.write(d)
        except BrokenPipeError: pass


class Enchufe(HTTPAdapter):
    """Manda a este servidor lo que se pide a la web del libro: así se graba también antes de publicar."""
    def send(self, p, **k):
        de = p.url; p = p.copy(); p.url = f"http://127.0.0.1:{PUERTO}/" + de.split("/", 3)[3]; k["proxies"] = {}
        r = super().send(p, **k); r.url = de; return r


def enchufa():
    global PUERTO
    if PUERTO: return
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Servidor); PUERTO = s.server_port
    threading.Thread(target=s.serve_forever, daemon=True).start(); antes = requests.Session.__init__
    def init(self): antes(self); self.mount(WEB, Enchufe()); self.mount("https://ejemplo.org", Enchufe())
    requests.Session.__init__ = init


def viaje(c, nuevo, mira):
    for x in c["casos"]:
        u = x["url"]; host, ruta = u.split("/", 3)[2], "/" + u.split("/", 3)[3]; x["pide"] = f"GET {ruta}\nHost: {host}"
        try:
            if x.get("apagado"): raise requests.ConnectionError("no se ha podido conectar")
            r = requests.get(u, timeout=x.get("espera", 10))
        except requests.RequestException as e:
            x["error"] = {"ReadTimeout": "ReadTimeout", "ConnectionError": "ConnectionError"}[type(e).__name__]; continue
        x["vuelve"] = {"codigo": r.status_code, "nombre": r.reason, "cabeceras": [[k, v] for k, v in r.headers.items() if k in ("Content-Type", "Retry-After")], "cuerpo": r.text if len(r.text) < 260 else r.text[:r.text.index("\n", 200)] + "\n  …"}
        x["dice"] = [["r.status_code", str(r.status_code), True], ["r.ok", str(r.ok), r.ok]]
        for n, f in (("r.raise_for_status()", r.raise_for_status), ("r.json()", r.json)):
            try: v = f(); x["dice"].append([n, "no hace nada" if v is None else "un diccionario con " + " y ".join(f"'{k}'" for k in v), True])
            except Exception as e: x["dice"].append([n, type(e).__name__, False])


def aplana(c, nuevo, mira):
    d = json.loads((DATOS / c["archivo"]).read_text())["alumnos"][:c.get("filas", 9)]; lineas, sitio = [], {}
    def baja(v, camino, antes, coma, n):
        ini = len(lineas); s = "  " * n + antes
        if isinstance(v, (dict, list)):
            es = isinstance(v, dict); hijos = list(v.items()) if es else list(enumerate(v)); lineas.append(s + ("{" if es else "["))
            for i, (k, w) in enumerate(hijos): baja(w, camino + (k,), json.dumps(k, ensure_ascii=False) + ": " if es else "", i < len(hijos) - 1, n + 1)
            lineas.append("  " * n + ("}" if es else "]") + ("," if coma else ""))
        else: lineas.append(s + json.dumps(v, ensure_ascii=False) + ("," if coma else ""))
        sitio[camino] = [ini, len(lineas) - 1]
    baja(d, (), "", False, 0); c["lineas"] = lineas
    for x in c["variantes"]:
        t = eval(x["codigo"], {"pd": pd, "alumnos": d}); x["columnas"] = list(t.columns)
        x["filas"] = [[[str(v), sitio[(i, *k.split("."))]] for k, v in zip(t.columns, f)] for i, f in enumerate(t.itertuples(index=False))]


def hoja(c, nuevo, mira):
    import openpyxl
    ns = nuevo(); ancho0 = 13
    for p in c["pasos"]:
        if "desde" in p:                                             # este paso sustituye al anterior: se repite desde el principio
            ns = nuevo(); [exec(q["codigo"], ns) for q in c["pasos"][:p["desde"]]]
        exec(p["codigo"], ns); ns["libro"].save("paso.xlsx") if "libro" in ns else None
        h = openpyxl.load_workbook("paso.xlsx" if "libro" in ns else "notas.xlsx").active; p["columnas"] = [h.column_dimensions[k].width if k in h.column_dimensions and h.column_dimensions[k].width else ancho0 for k in "ABCD"]
        p["fija"] = h.freeze_panes == "A2"; reglas = [r for x in h.conditional_formatting for r in x.rules]; p["filas"] = []
        for f in h.iter_rows(min_row=1, max_row=7, max_col=4):
            fila = []
            for z in f:
                v = z.value; q = {"v": "" if v is None else str(v)}
                num = v
                if isinstance(v, str) and v.startswith("="):
                    assert v == "=AVERAGE(D2:D6)", v; num = float(np.mean([h[f"D{i}"].value for i in range(2, 7) if h[f"D{i}"].value is not None])); q["f"] = 1
                if hasattr(num, "strftime"):
                    q["e"] = num.strftime("%d/%m/%Y") if z.number_format == "DD/MM/YYYY" else num.strftime("%Y-%m-%d %H:%M:%S"); q["d"] = 1
                    if len(q["e"]) > p["columnas"][z.column - 1]: q["e"] = "#######"
                elif isinstance(num, (int, float)): q["e"] = str(int(num * 10 + .5) / 10) if z.number_format == "0.0" else f"{num:g}"; q["d"] = 1
                else: q["e"] = q["v"]
                if z.font.b: q["b"] = 1
                if z.fill.fill_type: q["fondo"] = "#" + z.fill.fgColor.rgb[-6:]; q["tinta"] = "#" + z.font.color.rgb[-6:]
                if z.column == 4 and 2 <= z.row <= 6 and reglas:                     # una celda vacía cuenta como 0 en «menor que», y no en ISNUMBER
                    r = reglas[-1]; solo = r.type == "expression"; x = z.value
                    if (x is not None and x < 5) or (x is None and not solo): q["rojo"] = 1
                fila.append(q)
            p["filas"].append(fila)


def tres(c, nuevo, mira):
    for p in c["preguntas"]:
        salen = []
        for x in p["con"]:
            v = eval(x["codigo"], nuevo()); x["sale"] = repr(v).strip() if x["libreria"] != "pandas" else str(v)
            t = v.reset_index() if isinstance(v, pd.Series) else v if isinstance(v, pd.DataFrame) else v.df() if hasattr(v, "df") else pd.DataFrame(v.to_dict(as_series=False))
            salen.append([[float(z) if isinstance(z, (int, float, np.number)) else str(z) for z in f] for f in t.itertuples(index=False)])
        assert salen[0] == salen[1] == salen[2], (p["nombre"], salen)


def plan(c, nuevo, mira):
    import polars as pl, pyarrow.parquet as pq
    N, G = 400_000, 8; g = np.random.default_rng(0)
    d = pl.DataFrame({"fecha": np.datetime64("2026-01-01") + np.sort(g.integers(0, 365, N)).astype("timedelta64[D]"), "tienda": np.array(["Sants", "Gràcia", "Horta", "Clot"])[g.integers(0, 4, N)],
                      "producto": np.array([f"P{i:03}" for i in range(200)])[g.integers(0, 200, N)], "unidades": g.integers(1, 10, N), "precio": g.integers(100, 5000, N) / 100, "cliente": g.integers(1, 400000, N)})
    d.write_csv("grande.csv"); d.write_parquet("grande.parquet", row_group_size=N // G); m = pq.ParquetFile("grande.parquet").metadata; assert m.num_row_groups == G
    col = d.columns; peso = [[m.row_group(i).column(j).total_compressed_size for j in range(len(col))] for i in range(G)]; fechas = [m.row_group(i).column(0).statistics for i in range(G)]
    c["columnas"], c["grupos"] = col, [[str(s.min), str(s.max)] for s in fechas]; c["mb"] = {"csv": round(pathlib.Path("grande.csv").stat().st_size / 1e6, 1), "parquet": round(pathlib.Path("grande.parquet").stat().st_size / 1e6, 1)}
    for p in c["preguntas"]:
        q = eval(p["codigo"].replace("ventas.parquet", "grande.parquet"), {"pl": pl}); e = q.explain(); ns = [n for n in col if n in p["usa"]]
        assert f"PROJECT {len(ns)}/{len(col)} COLUMNS" in e or len(ns) == len(col), e
        van = [i for i in range(G) if not p.get("desde") or str(fechas[i].max) >= p["desde"]]
        p["lee"] = [[int(i in van and n in ns) for n in col] for i in range(G)]; p["mb"] = round(sum(peso[i][j] for i in van for j, n in enumerate(col) if n in ns) / 1e6, 2)
