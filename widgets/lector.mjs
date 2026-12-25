// lector.mjs · Enciende las opciones de read_csv y mira qué entiende pandas (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","archivo":"notas.csv","opciones":[{"codigo","columna"}],"metas":{"columna":"tipo"},"pistas":{"clave":"texto"}, "texto", "visto"}
// «texto» y «visto» los escribe herramientas/graba.py: cada combinación se ha leído de verdad con pandas (herramientas/tablas.py).
const ESTILOS = `
.lc{ --acento:#7A1F36; --suave:#F6F0EE; --verde:#0b6b62; --verdes:#DDF0ED; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.lc *{ box-sizing:border-box; min-width:0; } .lc p{ margin:0; }
.lc-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .lc-tit{ font:700 18px/1.2 var(--titulo); } .lc-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.lc-idea{ color:var(--sub); max-width:72ch; } .lc code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.lc h4{ margin:0 0 5px; font:600 13px var(--titulo); color:var(--banda); }
.lc pre{ margin:0; font:400 14px/1.6 var(--mono); background:var(--fondo); color:var(--tinta); padding:10px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.lc-op{ display:grid; gap:8px; } .lc-op button{ display:flex; gap:12px; align-items:center; text-align:left; font:500 14px/1.35 var(--mono); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:8px; padding:8px 14px; min-height:44px; cursor:pointer; overflow-wrap:anywhere; } .lc-op button:hover:not(:disabled){ background:var(--suave); } .lc-op button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .lc-op button:disabled{ opacity:.45; cursor:default; }
.lc-op i{ flex:none; width:38px; height:22px; border-radius:99px; background:#767676; position:relative; } .lc-op i::after{ content:""; position:absolute; top:3px; left:3px; width:16px; height:16px; border-radius:50%; background:#fff; transition:left .2s; } .lc-op [aria-checked=true] i{ background:var(--acento); } .lc-op [aria-checked=true] i::after{ left:19px; }
.lc table{ border-collapse:separate; border-spacing:0; margin:0; width:auto; font:400 14px/1.2 var(--mono); font-variant-numeric:tabular-nums; } .lc th,.lc td{ border:0; border-bottom:1px solid var(--fila); padding:7px 10px; text-align:left; background:#fff; color:var(--tinta); font-weight:400; overflow-wrap:anywhere; } .lc .n{ text-align:right; } .lc thead th{ font-weight:600; border-bottom:2px solid var(--tinta); vertical-align:bottom; } .lc thead i{ display:block; font:400 12px var(--mono); margin-top:3px; color:var(--acento); } .lc .bien{ background:var(--verdes); } .lc thead .bien i{ color:#084f48; } .lc tbody th{ color:var(--acento); background:var(--suave); font-weight:600; } .lc .na{ font-style:italic; color:var(--banda); }
.lc-cu{ font:600 14px var(--titulo); } .lc-narr{ padding:10px 12px; background:var(--suave); }
@container (max-width:560px){ .lc table{ font-size:12.5px; } .lc th,.lc td{ padding:6px 4px; } .lc thead i{ font-size:10.5px; } }
@media (prefers-reduced-motion:reduce){ .lc-op i::after{ transition:none; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
function render({ model, el }) {
  const O = model.get("opciones"), V = model.get("visto"), M = model.get("metas"), P = model.get("pistas"), on = O.map(() => 0); let ancho = 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="lc"><div class="lc-cab"><span class="lc-tit"></span><span class="lc-etq"></span></div><p class="lc-idea"></p><div><h4>El archivo, tal cual</h4><pre class="lc-tx"></pre></div><div class="lc-op" role="group" aria-label="Opciones de read_csv">' +
    O.map((o, i) => '<button type="button" role="switch" data-o="' + i + '"><i></i><span>' + esc(o.codigo) + "</span></button>").join("") + '</div><p class="lc-cu"></p><p class="lc-narr" aria-live="polite"></p><div><h4>Lo que entiende pandas</h4><div class="lc-ta"></div></div><div><h4>Lo que escribes</h4><pre class="lc-co"></pre></div></div>';
  const q = s => el.querySelector(s), T = [q(".lc-co"), q(".lc-ta"), q(".lc-narr")];
  q(".lc-tit").textContent = model.get("titulo") || ""; q(".lc-etq").textContent = model.get("etiqueta") || ""; q(".lc-idea").innerHTML = md(model.get("idea") || ""); q(".lc-tx").textContent = model.get("texto");
  const dibuja = u => {
    const [ids, ix] = V.casos[u], C = ids.map(i => V.cols[i]), b = c => M[c[0]] && c[1].startsWith(M[c[0]]);
    T[0].textContent = "pd.read_csv('" + model.get("archivo") + "'" + O.filter((_, i) => u[i] === "1").map(o => ",\n            " + o.codigo).join("") + ")";
    T[1].innerHTML = "<table><thead><tr><th></th>" + C.map(c => '<th class="' + (c[2] ? "n " : "") + (b(c) ? "bien" : "") + '">' + esc(c[0]) + "<i>" + esc(c[1]) + "</i></th>").join("") + "</tr></thead><tbody>" + ix.map((x, r) => '<tr><th scope="row">' + esc(x) + "</th>" + C.map(c => '<td class="' + (c[2] ? "n " : "") + (c[3][r] === "NaN" ? "na " : "") + (b(c) ? "bien" : "") + '">' + esc(c[3][r]) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
    const n = C.filter(b).length, t = Object.keys(M).length; q(".lc-cu").textContent = "Columnas con su tipo: " + n + " de " + t;
    T[2].innerHTML = md(P[Object.keys(P).find(k => [...k].every((x, i) => x === "." || x === u[i]))]);
  };
  function pinta() { dibuja(on.join("")); el.querySelectorAll("[data-o]").forEach((b, i) => { b.setAttribute("aria-checked", !!on[i]); b.disabled = i > 0 && !on[0]; }); }
  function mide() { const w = T[1].clientWidth; if (!w || w === ancho) return; ancho = w; const h = [0, 0, 0]; T.forEach(x => { x.style.minHeight = "0"; }); Object.keys(V.casos).forEach(u => { dibuja(u); T.forEach((x, i) => { h[i] = Math.max(h[i], x.offsetHeight); }); }); T.forEach((x, i) => { x.style.minHeight = h[i] + "px"; }); pinta(); }
  el.querySelectorAll("[data-o]").forEach((b, i) => b.onclick = () => { on[i] = 1 - on[i]; if (!on[0]) on.fill(0); pinta(); });
  pinta(); const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(T[1]);
  const letras = () => { ancho = 0; mide(); }, F = document.fonts; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
export default { render };
