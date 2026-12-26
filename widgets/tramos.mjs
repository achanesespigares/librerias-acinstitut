// tramos.mjs · Las mismas notas con más o menos tramos: el histograma cambia de forma (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","datos":"expresión","rango":[0,10],"hasta":25,"textos":[{"hasta":1,"t":"…"}]}
// «valores» y «cuentas» (lo que da np.histogram con 1, 2, 3… tramos) los escribe herramientas/graba.py.
const ESTILOS = `
.tr{ --acento:#7A1F36; --suave:#F6F0EE; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.tr *{ box-sizing:border-box; min-width:0; } .tr p{ margin:0; }
.tr-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .tr-tit{ font:700 18px/1.2 var(--titulo); } .tr-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.tr-idea{ color:var(--sub); max-width:72ch; } .tr code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; }
.tr-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; }
.tr label{ display:flex; gap:12px; align-items:center; font:600 14px var(--titulo); } .tr input{ flex:1 1 auto; height:44px; margin:0; accent-color:var(--acento); cursor:pointer; } .tr input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .tr label b{ font:600 18px var(--mono); width:1.6em; text-align:right; }
.tr svg{ display:block; width:100%; height:auto; max-width:640px; margin:0 auto; } .tr rect{ fill:var(--acento); transition:y .2s,height .2s; } .tr text{ font:400 13px var(--texto); fill:#333; } .tr circle{ fill:var(--tinta); fill-opacity:.55; } .tr line{ stroke:#777; } .tr .re{ stroke:#e4e4e4; }
.tr-narr{ padding:10px 12px; background:var(--suave); min-height:4.5em; } @container (max-width:560px){ .tr-narr{ min-height:7.9em; } .tr text{ font-size:19px; } }
`;
const md = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").split("`").map((s, i) => i % 2 ? "<code>" + s + "</code>" : s).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
function render({ model, el }) {
  const X = model.get("valores"), C = model.get("cuentas"), [a, b] = model.get("rango"), TX = model.get("textos"), N = C.length, W = 640, H = 330, L = 42, B = 74, w = W - L - 12, h = H - B - 14, x = t => L + (t - a) / (b - a) * w;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="tr"><div class="tr-cab"><span class="tr-tit">' + md(model.get("titulo")) + '</span><span class="tr-etq">' + md(model.get("etiqueta")) + '</span></div><p class="tr-idea">' + md(model.get("idea")) + '</p><label><span>Tramos</span><input type="range" min="1" max="' + N + '" step="1" value="' + (model.get("empieza") || 10) + '"><b></b></label><pre class="tr-cod"></pre><svg viewBox="0 0 ' + W + " " + H + '" role="img"></svg><p class="tr-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s);
  // las notas iguales se apilan debajo del eje
  const pila = new Map(), puntos = X.map(v => { const k = pila.get(v) || 0; pila.set(v, k + 1); return '<circle cx="' + x(v) + '" cy="' + (H - B + 34 + k * 8) + '" r="3.6"/>'; }).join("");
  function pinta() {
    const n = +q("input").value, c = C[n - 1], m = Math.max(...c), pas = m > 12 ? 5 : m > 5 ? 2 : 1, y = k => H - B - k / m * h; let s = "";
    for (let k = 0; k <= m; k += pas) s += '<line class="re" x1="' + L + '" x2="' + (W - 12) + '" y1="' + y(k) + '" y2="' + y(k) + '"/><text x="' + (L - 8) + '" y="' + (y(k) + 5) + '" text-anchor="end">' + k + "</text>";
    c.forEach((k, i) => { s += '<rect x="' + (x(a + i * (b - a) / n) + .75) + '" width="' + (w / n - 1.5) + '" y="' + y(k) + '" height="' + k / m * h + '"><title>' + k + "</title></rect>"; });
    s += '<line x1="' + L + '" x2="' + (W - 12) + '" y1="' + (H - B) + '" y2="' + (H - B) + '"/>'; for (let t = a; t <= b; t += 2) s += '<text x="' + x(t) + '" y="' + (H - B + 20) + '" text-anchor="middle">' + t + "</text>";
    q("svg").innerHTML = s + puntos; q("svg").setAttribute("aria-label", "Histograma con " + n + " tramos. Notas en cada uno: " + c.join(", "));
    q("label b").textContent = n; q(".tr-cod").textContent = "ax.hist(" + model.get("datos") + ", bins=" + n + ", range=(" + a + ", " + b + "))"; q(".tr-narr").innerHTML = md(TX.find(t => n <= t.hasta).t);
  }
  q("input").oninput = pinta; pinta();
}
export default { render };
