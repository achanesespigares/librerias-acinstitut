// mascara.mjs · Mueve el corte y mira qué notas pasan (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","notas":[8.5,…],"corte":5}. La comparación se hace aquí; comprobaciones/03.py la contrasta con NumPy.
const ESTILOS = `
.ma{ --acento:#7A1F36; --suave:#F6F0EE; --verde:#0b6b62; --verdes:#DDF0ED; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ma *{ box-sizing:border-box; min-width:0; } .ma p{ margin:0; }
.ma-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ma-tit{ font:700 18px/1.2 var(--titulo); } .ma-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ma-idea{ color:var(--sub); max-width:72ch; } .ma code{ font:500 13.5px var(--mono); background:var(--fondo); padding:0 3px; border-radius:3px; }
.ma-fil{ display:flex; gap:8px 14px; align-items:center; flex-wrap:wrap; } .ma label{ font:600 14px var(--titulo); } .ma output{ font:700 18px var(--mono); min-width:2.6em; }
.ma input{ flex:1 1 200px; height:44px; accent-color:var(--acento); margin:0; } .ma input:focus-visible,.ma-b:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ma-b{ font:500 16px var(--mono); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; min-width:50px; min-height:44px; cursor:pointer; } .ma-b[aria-pressed=true]{ background:var(--tinta); color:#fff; }
.ma-r{ display:grid; gap:5px; } .ma-r > b{ font:600 14px var(--mono); overflow-wrap:anywhere; } .ma-g{ display:grid; gap:4px; font:500 15px/1 var(--mono); } .ma-g span{ display:grid; place-items:center; min-height:40px; border:1px solid var(--fila); border-radius:5px; }
.ma-g .si{ background:var(--verdes); border-color:var(--verde); color:#084f48; font-weight:700; } .ma-g .no{ color:var(--banda); background:var(--fondo); } .ma-g .hu{ border-style:dashed; }
.ma-c{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; } .ma-c p{ background:var(--fondo); border-radius:8px; padding:9px 12px; font-size:14px; } .ma-c b{ display:block; font:700 20px/1.35 var(--mono); } .ma-c code{ background:none; padding:0; }
@container (max-width:560px){ .ma-g{ font-size:12px; gap:2px; } .ma-c{ grid-template-columns:minmax(0,1fr); gap:6px; } .ma-c p{ display:flex; justify-content:space-between; gap:10px; align-items:baseline; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
let NUM = 0;
function render({ model, el }) {
  const N = model.get("notas") || [], id = "ma" + (++NUM); let op = ">=";
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ma"><div class="ma-cab"><span class="ma-tit"></span><span class="ma-etq"></span></div><p class="ma-idea"></p><div class="ma-fil"><button type="button" class="ma-b" data-o="&gt;=">&gt;=</button><button type="button" class="ma-b" data-o="&lt;">&lt;</button><label for="' + id + '">Corte</label><input id="' + id + '" type="range" min="0" max="10" step="0.5"><output for="' + id + '"></output></div><div class="ma-r"><b>notas</b><div class="ma-g"></div></div><div class="ma-r"><b class="m"></b><div class="ma-g"></div></div><div class="ma-r"><b class="e"></b><div class="ma-g"></div></div><div class="ma-c" aria-live="polite"></div></div>';
  const q = s => el.querySelector(s), G = el.querySelectorAll(".ma-g"), I = q("input"); I.value = model.get("corte") ?? 5;
  q(".ma-tit").textContent = model.get("titulo") || ""; q(".ma-etq").textContent = model.get("etiqueta") || ""; q(".ma-idea").innerHTML = md(model.get("idea") || "");
  G.forEach(g => g.style.gridTemplateColumns = "repeat(" + N.length + ",minmax(0,1fr))"); G[0].innerHTML = N.map(x => "<span>" + x.toFixed(1) + "</span>").join("");
  function pinta() {
    const c = +I.value, t = c.toFixed(1), M = N.map(x => op === ">=" ? x >= c : x < c), S = N.filter((x, i) => M[i]);
    q("output").textContent = t; q(".m").textContent = "notas " + op + " " + t; q(".e").textContent = "notas[notas " + op + " " + t + "]";
    G[1].innerHTML = M.map(x => '<span class="' + (x ? "si" : "no") + '">' + (x ? "True" : "False") + "</span>").join("");
    G[2].innerHTML = S.map(x => '<span class="si">' + x.toFixed(1) + "</span>").join("") + '<span class="hu"></span>'.repeat(N.length - S.length);
    q(".ma-c").innerHTML = "<p><code>.sum()</code><b>" + S.length + "</b></p><p><code>.mean()</code><b>" + (S.length / N.length).toFixed(2) + "</b></p><p><code>.any()</code><b>" + (S.length ? "True" : "False") + "</b></p>";
    el.querySelectorAll("[data-o]").forEach(b => b.setAttribute("aria-pressed", b.dataset.o === op));
  }
  I.oninput = pinta; el.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { op = b.dataset.o; pinta(); }); pinta();
}
export default { render };
