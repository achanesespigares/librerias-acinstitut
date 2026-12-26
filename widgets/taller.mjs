// taller.mjs · Escribe pandas y ejecútalo aquí mismo (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Python corre en el navegador (Pyodide, en un Web Worker para que un bucle sin fin no congele la página).
// Se sirve junto al libro (herramientas/motor.py lo copia en <web>/pyodide/); si no está, se pide a la CDN de Pyodide.
// Directiva: {"titulo","etiqueta","idea","datos":"código que prepara la tabla","ejemplos":[{"nombre","codigo","visto":{…}}]}
// «visto» lo escribe herramientas/graba.py ejecutando el código con pandas: es lo que se ve antes de pulsar Ejecutar.
const VERSION = "314.0.7", CDN = "https://cdn.jsdelivr.net/pyodide/v" + VERSION + "/full/";
// No vienen en Pyodide: son Python puro y se cogen de PyPI (herramientas/motor.py los guarda junto al libro).
const PYPI = {
  seaborn: "https://files.pythonhosted.org/packages/83/11/00d3c3dfc25ad54e731d91449895a79e4bf2384dc3ac01809010ba88f6d5/seaborn-0.13.2-py3-none-any.whl",
  et_xmlfile: "https://files.pythonhosted.org/packages/c1/8b/5fe2cc11fee489817272089c4203e679c63b570a5aaeb18d852ae3cbba6a/et_xmlfile-2.0.0-py3-none-any.whl",
  openpyxl: "https://files.pythonhosted.org/packages/c0/da/977ded879c29cbd04de313843e76868e6e13408a94ed6b987245dc7c8506/openpyxl-3.1.5-py2.py3-none-any.whl",
};
// El mismo Python sirve para el navegador y para herramientas/graba.py, que lo lee de aquí.
const MIRA = String.raw`# <mira>
import ast, base64, contextlib, io, json, math, os, re, sys, warnings
import numpy as np
import pandas as pd

def _columna(s):
    """Los valores de una columna, escritos como los escribe pandas: los decimales, todos con el mismo largo."""
    if pd.api.types.is_float_dtype(s.dtype):
        v = [None if pd.isna(x) else round(float(x), 6) for x in s]
        d = max([len(repr(x).split('.')[1]) if 'e' not in repr(x) else 6 for x in v if x is not None and math.isfinite(x)] or [1])
        return ['NaN' if x is None else format(x, '.%df' % d) for x in v]
    if pd.api.types.is_datetime64_any_dtype(s.dtype) and (s.dropna() == s.dropna().dt.normalize()).all():
        return ['NaT' if pd.isna(x) else x.strftime('%Y-%m-%d') for x in s]
    return ['NaN' if x is None or x is pd.NaT or (not isinstance(x, (list, tuple, dict)) and pd.isna(x)) else str(x) for x in s]

def mira(v, tope=30):
    """Un resultado, listo para dibujar: tabla, o texto."""
    if isinstance(v, pd.Series):
        t = v.to_frame(name='' if v.name is None else v.name)
    elif isinstance(v, pd.DataFrame):
        t = v
    else:
        return {'texto': repr(v)}
    ind = t.index.to_frame(index=False)
    cols = [_columna(ind.iloc[:, j]) for j in range(ind.shape[1])] + [_columna(t.iloc[:, j]) for j in range(t.shape[1])]
    nombres = ['' if n is None else str(n) for n in t.index.names]
    filas = [list(f) for f in zip(*cols)]
    num = [pd.api.types.is_numeric_dtype(d) for d in t.dtypes]
    return {'indice': nombres, 'columnas': [str(c) for c in t.columns], 'num': num, 'filas': filas[:tope], 'total': len(filas)}

def _es_letras(v):
    if isinstance(v, dict):
        return any(_es_letras(x) for x in [*v, *v.values()])
    if isinstance(v, (list, tuple, set)):
        return any(_es_letras(x) for x in v)
    return type(v).__module__.split('.')[0] == 'sympy'

def formula(v):
    """Lo que devuelve SymPy, en MathML: el navegador lo escribe como en un libro."""
    from sympy import mathml, sympify
    def una(x):
        if isinstance(x, dict):
            return '<mo>,</mo><mspace width="0.6em"/>'.join(una(a) + '<mo>:</mo>' + una(b) for a, b in x.items())
        if isinstance(x, (list, tuple, set)):
            return '<mo>[</mo>' + '<mo>,</mo><mspace width="0.6em"/>'.join(una(a) for a in x) + '<mo>]</mo>'
        t = mathml(sympify(x), printer='presentation')
        for a, b in (('&InvisibleTimes;', '&#8290;'), ('&ExponentialE;', 'e'), ('&dd;', 'd'), ('&ImaginaryI;', 'i'), ('<mo>-</mo>', '<mo>−</mo>'), ('<mo>(</mo>', '<mo lspace="0" rspace="0">(</mo>'), ('<mo>)</mo>', '<mo lspace="0" rspace="0">)</mo>'), *((f'<mi>{f}</mi>', f'<mspace width="0.17em"/><mi>{f}</mi>') for f in ('sin', 'cos', 'tan', 'log', 'erf'))):
            t = t.replace(a, b)
        return t
    return '<math displaystyle="true"><mrow>' + una(v) + '</mrow></math>'

def prepara_dibujo():
    """Matplotlib dibuja en SVG, con figuras algo más pequeñas para que se lean en un móvil. show() no abre ventanas."""
    import matplotlib
    matplotlib.use('svg')
    matplotlib.rcParams.update({'svg.fonttype': 'none', 'svg.hashsalt': 'ac', 'figure.figsize': (4.8, 3.3), 'font.size': 11, 'figure.max_open_warning': 0})
    import matplotlib.pyplot as plt
    plt.show = lambda *a, **k: None

def figuras(tope=3):
    """Las figuras abiertas, como texto SVG (o PNG, si son enormes), con una descripción para quien no las ve."""
    plt = sys.modules.get('matplotlib.pyplot')
    if plt is None:
        return []
    sal = []
    for n in plt.get_fignums()[:tope]:
        f, s = plt.figure(n), io.StringIO()
        f.savefig(s, format='svg', bbox_inches='tight', metadata={'Date': None})
        t = re.sub(r'<metadata>.*?</metadata>|<!--.*?-->|<\?xml.*?\?>|<!DOCTYPE.*?>', '', s.getvalue(), flags=re.S)
        t = re.sub(r'\s*\n\s*', ' ', t).replace('> <', '><').strip()
        w, h = (round(float(x) * 4 / 3) for x in re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"', t).groups())
        ejes = [' · '.join(x for x in (a.get_title() or a.get_title('left'), a.get_xlabel() and 'horizontal: ' + a.get_xlabel(), a.get_ylabel() and 'vertical: ' + a.get_ylabel()) if x) for a in f.axes]
        r = {'w': w, 'h': h, 'alt': 'Gráfico. ' + ('; '.join(x for x in ejes if x) or 'No tiene título ni nombres en los ejes.')}
        if len(t) > 600000:
            b = io.BytesIO(); f.savefig(b, format='png', dpi=130, bbox_inches='tight'); r['png'] = base64.b64encode(b.getvalue()).decode()
        else:
            r['svg'] = t
        sal.append(r)
    return sal

def _es_dibujo(v):
    if isinstance(v, (list, tuple, np.ndarray)) and len(v):
        return any(_es_dibujo(x) for x in list(v)[-1:])
    return type(v).__module__.split('.')[0] in ('matplotlib', 'seaborn')

def _hay():
    return {f: os.stat(f).st_mtime_ns for f in os.listdir('.') if os.path.isfile(f)}

def ejecuta(codigo, ns):
    """Ejecuta el código y devuelve lo que escribe, lo que vale la última línea, los avisos y el error."""
    r, dicho, antes = {}, io.StringIO(), _hay()
    if 'matplotlib.pyplot' in sys.modules:
        sys.modules['matplotlib.pyplot'].close('all')
    with warnings.catch_warnings(record=True) as av, contextlib.redirect_stdout(dicho):
        warnings.simplefilter('always')
        warnings.simplefilter('ignore', PendingDeprecationWarning)
        warnings.filterwarnings('ignore', message='bitcount function|JsProxy|The [xy] parameter as float')     # del motor del navegador, no de quien escribe
        try:
            arbol = ast.parse(codigo)
            ultima = arbol.body.pop() if arbol.body and isinstance(arbol.body[-1], ast.Expr) else None
            exec(compile(arbol, '<taller>', 'exec'), ns)
            if ultima is not None:
                v = eval(compile(ast.Expression(ultima.value), '<taller>', 'eval'), ns)
                if v is not None and not _es_dibujo(v):
                    r['valor'] = mira(v)
                    if _es_letras(v):
                        r['formula'] = formula(v)
        except BaseException as e:
            n = e.lineno if isinstance(e, SyntaxError) else None
            t = e.__traceback__
            while t is not None:
                if t.tb_frame.f_code.co_filename == '<taller>':
                    n = t.tb_lineno
                t = t.tb_next
            r['error'] = {'tipo': type(e).__name__, 'texto': (str(e.msg if isinstance(e, SyntaxError) else e).strip().split('\n') or [''])[0][:300], 'linea': n}
    if dicho.getvalue():
        r['dicho'] = dicho.getvalue()[:6000]
    nuevos = [] if 'error' in r else sorted(f for f, t in _hay().items() if antes.get(f) != t)[:3]
    if nuevos:
        r['archivos'] = nuevos
    fig = [] if 'error' in r else figuras()
    if fig:
        r['figuras'] = fig
    if av:
        r['avisos'] = sorted({x.category.__name__ + ': ' + str(x.message).strip().split('\n')[0] for x in av})[:3]
    return r
# </mira>`;
const PISTAS = {
  KeyError: "Pandas no encuentra ese nombre. ¿Se llama así la columna, con las mismas mayúsculas? ¿O se ha convertido en el índice?",
  NameError: "Ese nombre no existe. ¿Está escrito igual que cuando lo creaste?",
  AttributeError: "Esa operación no existe para lo que tienes entre manos. Revisa cómo se escribe.",
  TypeError: "Le pides una cuenta a algo que no la admite, como la media de una columna de texto.",
  SyntaxError: "Python no entiende esa línea. Suele faltar un paréntesis, una comilla o una coma.",
  HTTPError: "El servidor ha contestado que no. El número dice por qué.",
  ConnectionError: "No se ha podido llegar. Desde una página web, además, el otro servidor tiene que dar permiso.",
  MissingSchema: "La dirección tiene que empezar por https://.",
  ColumnNotFoundError: "Esa columna no está. El mensaje dice cuáles hay.",
  CatalogException: "DuckDB no encuentra esa tabla. Tiene que ser una variable o un archivo entre comillas.",
  NotImplementedError: "La librería no conoce ninguna receta para esto.",
  ModuleNotFoundError: "Aquí solo están Python, pandas, NumPy y la librería del capítulo.",
};
const pista = e => e.tipo === "TypeError" && /missing .* argument/.test(e.texto) ? "Falta un dato entre los paréntesis. El mensaje dice cómo se llama."
  : /does not support `Series` assignment/.test(e.texto) ? "En Polars no se cambia una columna con corchetes. Se añade con with_columns, y sale una tabla nueva."
  : /in sheet title/.test(e.texto) ? "El nombre de una hoja no puede llevar / \\ ? * : ni corchetes." : PISTAS[e.tipo];
const ESTILOS = `
.ta{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ta *{ box-sizing:border-box; min-width:0; } .ta p{ margin:0; }
.ta-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ta-tit{ font:700 18px/1.2 var(--titulo); } .ta-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ta-idea{ color:var(--sub); max-width:72ch; } .ta code{ font:500 13.5px var(--mono); background:var(--fondo); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ta-fila{ display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
.ta label{ font:600 14px var(--titulo); } .ta select{ font:400 16px var(--texto); min-height:44px; padding:0 10px; border:1px solid var(--tinta); border-radius:8px; background:#fff; color:var(--tinta); max-width:100%; }
.ta textarea{ display:block; width:100%; border:2px solid var(--tinta); border-radius:8px; background:var(--fondo); color:var(--tinta); font:400 16px/1.6 var(--mono); padding:12px 14px; resize:vertical; white-space:pre; overflow-x:auto; tab-size:4; }
.ta textarea:focus-visible,.ta button:focus-visible,.ta select:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ta-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 18px; min-height:44px; cursor:pointer; } .ta-b:hover{ background:var(--suave); } .ta-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ta-b.prim:hover{ background:var(--oscuro); } .ta-b:disabled{ opacity:.45; cursor:default; }
.ta-est{ font-size:14px; color:var(--banda); flex:1 1 200px; }
.ta-res{ display:grid; gap:12px; border-top:1px solid var(--fila); padding-top:14px; min-height:150px; align-content:start; } .ta-de{ font:600 13px var(--titulo); color:var(--banda); }
.ta-sc{ overflow-x:auto; } .ta table{ border-collapse:collapse; font-size:15px; font-variant-numeric:tabular-nums; margin:0; width:auto; } .ta th,.ta td{ text-align:left; padding:6px 14px 6px 0; border:0; border-bottom:1px solid var(--fila); background:none; color:var(--tinta); white-space:nowrap; } .ta .n{ text-align:right; padding:6px 14px; } .ta th{ font-weight:700; } .ta tbody th{ color:var(--acento); } .ta .na{ color:var(--banda); font-style:italic; }
.ta pre{ margin:0; font:400 14px/1.6 var(--mono); background:var(--fondo); color:var(--tinta); padding:12px 14px; border-radius:8px; overflow-x:auto; }
.ta a.ta-b{ display:inline-flex; align-items:center; text-decoration:none; } .ta-ma{ overflow-x:auto; overflow-y:hidden; padding:6px 2px; font-size:21px; } .ta img{ display:block; max-width:100%; height:auto; margin:0; background:#fff; } @container (max-width:560px){ .ta img.gr{ max-width:none; width:560px; } }
.ta-err{ background:var(--suave); padding:12px 14px; border-radius:8px; display:grid; gap:6px; } .ta-err b{ color:var(--acento); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cel = x => x === "NaN" ? '<span class="na">NaN</span>' : esc(x);
function dibuja(r) {
  let h = "";
  if (r.dicho) h += "<pre>" + esc(r.dicho.replace(/\n$/, "")) + "</pre>";
  if (r.formula) h += '<div class="ta-ma">' + r.formula + "</div>";
  if (r.valor && r.valor.texto !== undefined) h += "<pre>" + esc(r.valor.texto) + "</pre>";
  else if (r.valor) {
    const v = r.valor, k = v.indice.length;
    h += '<div class="ta-sc"><table><thead><tr>' + v.indice.map(n => "<th>" + esc(n) + "</th>").join("") + v.columnas.map((c, i) => '<th class="' + (v.num[i] ? "n" : "") + '">' + esc(c) + "</th>").join("") + "</tr></thead><tbody>" +
      v.filas.map(f => "<tr>" + f.map((x, i) => i < k ? "<th>" + cel(x) + "</th>" : '<td class="' + (v.num[i - k] ? "n" : "") + '">' + cel(x) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
    if (v.total > v.filas.length) h += "<p>Se ven " + v.filas.length + " de " + v.total + " filas.</p>";
    if (!v.total) h += "<p>La tabla ha salido vacía.</p>";
  }
  (r.figuras || []).forEach(f => { h += '<div class="ta-sc"><img alt="' + esc(f.alt) + '" width="' + f.w + '" height="' + f.h + '"' + (f.w > 560 ? ' class="gr"' : "") + ' src="data:image/' + (f.png ? "png;base64," + f.png : "svg+xml;charset=utf-8," + encodeURIComponent(f.svg)) + '"></div>'; });
  if (r.archivos) h += r.listos ? '<div class="ta-fila">' + r.archivos.filter(n => r.listos[n]).map(n => '<a class="ta-b" download="' + esc(n) + '" href="' + URL.createObjectURL(new Blob([r.listos[n]])) + '">Descargar ' + esc(n) + "</a>").join("") + "</div>" : "<p>Ha creado <b>" + r.archivos.map(esc).join("</b> y <b>") + "</b>. Pulsa Ejecutar y podrás descargarlo.</p>";
  if (r.error) h += '<div class="ta-err"><p><b>' + esc(r.error.tipo) + "</b>" + (r.error.linea ? ", en la línea " + r.error.linea : "") + "</p><p><code>" + esc(r.error.texto) + "</code></p>" + (pista(r.error) ? "<p>" + esc(pista(r.error)) + "</p>" : "") + "</div>";
  if (r.avisos) h += '<div class="ta-err"><p><b>Aviso.</b> El programa sigue, pero Python te dice esto:</p>' + r.avisos.map(a => "<p><code>" + esc(a) + "</code></p>").join("") + "</div>";
  return h || "<p>No hay nada que enseñar. Para ver un resultado, escribe su nombre en la última línea.</p>";
}
// Un solo Python por página, que se carga la primera vez que alguien pulsa Ejecutar.
let PY = null;
function python(con) {
  if (PY) return PY.listo.then(() => pide(con));
  const yo = PY = { w: null }, local = new URL("../pyodide/", import.meta.url).href;
  yo.listo = fetch(local + "pyodide.mjs", { method: "HEAD" }).then(r => r.ok ? local : CDN).catch(() => CDN).then(base => new Promise((si, no) => {
    const w = yo.w = new Worker(URL.createObjectURL(new Blob([`import { loadPyodide } from "${base}pyodide.mjs";
let py, ns;
self.onmessage = async ({ data: m }) => { try {
  if (m.mira) { py = await loadPyodide({ indexURL: "${base}" }); self.postMessage({ paso: 1 }); await py.loadPackage("pandas", { messageCallback() {} }); py.runPython(m.mira); self.postMessage({ listo: JSON.parse(py.runPython("import json, numpy; json.dumps({'pandas': pd.__version__, 'numpy': numpy.__version__})")) }); }
  else if (m.paquetes) { const PYPI = ${JSON.stringify(Object.fromEntries(Object.entries(PYPI).map(([k, u]) => [k, base === CDN ? u : base + u.split("/").pop()])))}; for (const p of m.paquetes) await py.loadPackage(PYPI[p] || p, { messageCallback() {} });
    py.runPython(m.prepara); self.postMessage({ listo: JSON.parse(py.runPython("json.dumps({{'sklearn': 'scikit-learn'}.get(k, k): sys.modules[k].__version__ for k in ('pandas', 'numpy', 'matplotlib', 'seaborn', 'sympy', 'scipy', 'sklearn', 'requests', 'openpyxl', 'polars', 'duckdb') if k in sys.modules})")) }); }
  else { py.globals.set("_c", m.codigo); py.globals.set("_d", m.datos); const hecho = py.runPython("_ns = {'__name__': '__main__'}; exec(_d, _ns); json.dumps(ejecuta(_c, _ns))"), archivos = {};
    for (const n of JSON.parse(hecho).archivos || []) { const d = py.FS.readFile(py.FS.cwd() + "/" + n); if (d.length < 5e6) archivos[n] = d; } self.postMessage({ hecho, archivos }); }
} catch (e) { self.postMessage({ fallo: String(e) }); } };`], { type: "text/javascript" })), { type: "module" });
    w.onmessage = ({ data: m }) => { if (m.paso) yo.avisa && yo.avisa("Python ya está. Ahora, pandas…"); else if (m.listo) { yo.version = m.listo; si(); } else no(new Error(m.fallo)); };
    w.onerror = e => no(new Error(e.message || "carga")); w.postMessage({ mira: MIRA });
  }));
  yo.listo.catch(() => { if (yo.w) yo.w.terminate(); if (PY === yo) PY = null; });
  return yo.listo.then(() => pide(con));
}
// Lo que pesa solo se carga en los talleres que lo usan. Se importa aquí para que esa espera no cuente en los 15 segundos.
const CON = {
  matplotlib: [["matplotlib"], "prepara_dibujo()"],
  seaborn: [["matplotlib", "seaborn"], "prepara_dibujo(); import seaborn"],
  sympy: [["sympy"], "import sympy; formula(sympy.sqrt(2))"],
  scipy: [["matplotlib", "scipy"], "prepara_dibujo(); import scipy.optimize, scipy.integrate, scipy.stats"],
  requests: [["requests"], "import requests; requests.Session()"],
  openpyxl: [["et_xmlfile", "openpyxl"], "import openpyxl.styles, openpyxl.formatting.rule; pd.DataFrame({'a': [1]}).to_excel(io.BytesIO())"],
  informe: [["matplotlib", "et_xmlfile", "openpyxl"], "prepara_dibujo(); import openpyxl.styles, openpyxl.drawing.image; pd.DataFrame({'a': [1]}).to_excel(io.BytesIO())"],
  polars: [["polars", "duckdb"], "import polars, duckdb; duckdb.sql('select 1').fetchall()"],
  "scikit-learn": [["matplotlib", "scikit-learn"], "prepara_dibujo(); import sklearn.datasets, sklearn.neighbors, sklearn.tree, sklearn.model_selection, sklearn.pipeline, sklearn.preprocessing, sklearn.metrics, sklearn.dummy"],
};
function pide(con) {
  const yo = PY; yo.tiene = yo.tiene || new Set(); if (!CON[con] || yo.tiene.has(con)) return;
  yo.avisa && yo.avisa("pandas ya está. Ahora, " + CON[con][0].map(p => ({ matplotlib: "Matplotlib", sympy: "SymPy", scipy: "SciPy", polars: "Polars", duckdb: "DuckDB" }[p] || p)).filter(p => p !== "et_xmlfile").join(" y ") + ": unos segundos más…");
  return new Promise((si, no) => { yo.w.onmessage = ({ data: m }) => { if (m.listo) { yo.version = m.listo; yo.tiene.add(con); si(); } else no(new Error(m.fallo)); }; yo.w.postMessage({ paquetes: CON[con][0], prepara: CON[con][1] }); });
}
const corre = (codigo, datos) => new Promise((si, no) => {
  const w = PY.w, r = setTimeout(() => { w.terminate(); PY = null; no(new Error("tiempo")); }, 15000);
  w.onmessage = ({ data: m }) => { clearTimeout(r); m.hecho ? si({ ...JSON.parse(m.hecho), listos: m.archivos }) : no(new Error(m.fallo)); };
  w.postMessage({ codigo, datos });
});
let NUM = 0;
function render({ model, el }) {
  const E = model.get("ejemplos") || [], datos = model.get("datos") || "", id = "ta" + (++NUM);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ta"><div class="ta-cab"><span class="ta-tit"></span><span class="ta-etq"></span></div><p class="ta-idea"></p>' +
    (E.length > 1 ? '<div class="ta-fila"><label for="' + id + 'e">Empieza por</label><select id="' + id + 'e">' + E.map((x, i) => '<option value="' + i + '">' + esc(x.nombre) + "</option>").join("") + "</select></div>" : "") +
    '<textarea id="' + id + 'c" aria-label="Tu código" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off"></textarea>' +
    '<div class="ta-fila"><button type="button" class="ta-b prim">Ejecutar ▶</button><button type="button" class="ta-b">Como estaba</button><span class="ta-est" role="status"></span></div><div class="ta-res" aria-live="polite"></div></div>';
  const q = s => el.querySelector(s), c = q("textarea"), [b, d] = el.querySelectorAll(".ta-b"), est = q(".ta-est"), res = q(".ta-res");
  q(".ta-tit").textContent = model.get("titulo") || ""; q(".ta-etq").textContent = model.get("etiqueta") || ""; q(".ta-idea").innerHTML = md(model.get("idea") || "");
  let i = 0;
  const alto = () => { c.rows = Math.min(16, Math.max(4, c.value.split("\n").length + 1)); };
  const LIB = model.get("libreria") || "pandas", CARGA = model.get("carga") || LIB.toLowerCase();
  const pon = () => { c.value = E[i].codigo; alto(); est.textContent = ""; res.innerHTML = E[i].visto ? '<p class="ta-de">Resultado guardado, con ' + LIB + " " + esc(E[i].visto[LIB.toLowerCase()]) + "</p>" + dibuja(E[i].visto) : ""; };
  if (q("select")) q("select").onchange = e => { i = +e.target.value; pon(); };
  d.onclick = pon; c.oninput = alto;
  c.onkeydown = e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); b.click(); } };
  b.onclick = async () => {
    b.disabled = true; est.textContent = PY && PY.version ? "Ejecutando…" : "Descargando Python. La primera vez tarda un poco…";
    try {
      const espera = python(CARGA); PY.avisa = t => { est.textContent = t; };
      await espera; est.textContent = "Ejecutando…";
      const r = await corre(c.value, datos); est.textContent = "Hecho.";
      res.innerHTML = '<p class="ta-de">Ejecutado ahora en tu navegador, con ' + LIB + " " + esc(PY.version[LIB.toLowerCase()]) + "</p>" + dibuja(r);
    } catch (e) {
      est.textContent = "";
      res.innerHTML = '<div class="ta-err"><p>' + (e.message === "tiempo" ? "<b>Lo he parado.</b> Llevaba 15 segundos. ¿Hay un bucle que no termina?" : "<b>Aquí no se ha podido cargar Python.</b> Hace falta conexión la primera vez, y algunas páginas no dejan descargarlo. Puedes copiar el código y probarlo en tu ordenador.") + "</p></div>" + (E[i].visto && c.value === E[i].codigo ? '<p class="ta-de">Resultado guardado, con ' + LIB + " " + esc(E[i].visto[LIB.toLowerCase()]) + "</p>" + dibuja(E[i].visto) : "");
    }
    b.disabled = false;
  };
  if (E.length) pon();
}
export default { render };
