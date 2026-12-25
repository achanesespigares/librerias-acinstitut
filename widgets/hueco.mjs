// hueco.mjs · ¿Cuánto vale un hueco? Pon la nota que falta y mira qué grupo gana (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea"}. Son las notas de programas/12-agrupar.py; comprobaciones/07.py compara cada posición con pandas.
const ESTILOS = `
.hu{ --acento:#7A1F36; --suave:#F6F0EE; --verde:#0b6b62; --verdes:#DDF0ED; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.hu *{ box-sizing:border-box; min-width:0; } .hu p{ margin:0; }
.hu-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .hu-tit{ font:700 18px/1.2 var(--titulo); } .hu-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; } .hu-idea{ color:var(--sub); max-width:72ch; } .hu code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; }
.hu-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.hu-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; cursor:pointer; } .hu-b:hover{ background:var(--suave); } .hu-b:focus-visible,.hu input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .hu-b[aria-pressed=true]{ background:var(--tinta); color:#fff; }
.hu label{ display:flex; gap:12px; align-items:center; font:600 14px var(--titulo); } .hu input{ flex:1 1 auto; height:44px; margin:0; accent-color:var(--acento); cursor:pointer; } .hu label b{ font:600 18px var(--mono); width:3.4em; text-align:right; }
.hu-g{ display:grid; grid-template-columns:2.2em minmax(0,1fr) 3.6em; gap:10px; align-items:center; } .hu-g > b{ font:700 15px var(--titulo); } .hu-g > strong{ font:600 17px var(--mono); text-align:right; }
.hu-no{ display:flex; gap:5px; flex-wrap:wrap; font:500 14px/1 var(--mono); } .hu-no span{ border:1px solid var(--fila); border-radius:5px; padding:7px 7px; background:#fff; } .hu-no .q{ border:2px dashed var(--acento); color:var(--acento); padding:6px; } 
.hu-ba{ height:20px; background:var(--fondo); border-radius:4px; overflow:hidden; margin-top:6px; } .hu-ba i{ display:block; height:100%; background:#8a8a8a; transition:width .25s; } .hu-g.va .hu-ba i{ background:var(--verde); }
.hu-to{ font:600 14px var(--titulo); color:var(--sub); } .hu-to b{ font:600 17px var(--mono); color:var(--tinta); } .hu-narr{ padding:10px 12px; background:var(--suave); min-height:4.5em; }
@container (max-width:560px){ .hu label{ flex-wrap:wrap; } .hu input{ order:3; flex-basis:100%; } .hu label b{ margin-left:auto; } .hu-narr{ min-height:6.7em; } }
@media (prefers-reduced-motion:reduce){ .hu-ba i{ transition:none; } }
`;
const A = [["Lucía", 8.5], ["Marc", 6.0], ["Elena", 7.1]], B = [["Aisha", 9.2], ["Pau", 4.8], ["Hugo", 5.5], ["Iker", 6.7]];
const media = v => v.reduce((a, b) => a + b, 0) / v.length;
function render({ model, el }) {
  const a = A.map(x => x[1]), b = B.map(x => x[1]), E = [["Saltarla", null], ["Un cero", 0], ["La media de todos", media([...a, ...b])], ["La media del 2A", media(a)]]; let x = null, r = 5;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="hu"><div class="hu-cab"><span class="hu-tit"></span><span class="hu-etq"></span></div><p class="hu-idea"></p><div class="hu-fil" role="group" aria-label="Qué hacer con el hueco">' + E.map((e, i) => '<button type="button" class="hu-b" data-e="' + i + '">' + e[0] + "</button>").join("") +
    '</div><label><span>La nota de Nora</span><input type="range" min="0" max="10" step="0.1" value="5"><b></b></label><div class="hu-g" data-g="2A"></div><div class="hu-g" data-g="2B"></div><p class="hu-to">La media de todos: <b></b></p><p class="hu-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s); q(".hu-tit").textContent = model.get("titulo") || ""; q(".hu-etq").textContent = model.get("etiqueta") || ""; q(".hu-idea").textContent = model.get("idea") || "";
  function pinta() {
    const ga = x === null ? a : [...a, x], ma = media(ga), mb = media(b), t = media([...ga, ...b]), d = Math.abs(ma - mb) < 1e-9 ? 0 : ma - mb, f = x === null ? "NaN" : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? x.toFixed(1) : x.toFixed(2);
    const g = (n, L, m, va, h) => { const G = q('[data-g="' + n + '"]'); G.className = "hu-g" + (va ? " va" : ""); G.innerHTML = "<b>" + n + '</b><div><div class="hu-no">' + L.map(y => '<span title="' + y[0] + '">' + y[1].toFixed(1) + "</span>").join("") + (h ? '<span class="q" title="Nora">' + f + "</span>" : "") + '</div><div class="hu-ba"><i style="width:' + m * 10 + '%"></i></div></div><strong>' + m.toFixed(2) + "</strong>"; };
    g("2A", A, ma, d > 0, 1); g("2B", B, mb, d < 0, 0); q("label b").textContent = f; q(".hu-to b").textContent = t.toFixed(2); if (x !== null) q("input").value = x;
    q(".hu-narr").innerHTML = (d > 0 ? "<b>Va mejor el 2A.</b> " : d < 0 ? "<b>Va mejor el 2B.</b> " : "<b>Empatan.</b> ") + (x === null ? "pandas ha dividido entre tres notas, y no entre cuatro. Es lo que hace si no le dices nada." : d === 0 ? "Aquí está la frontera: con una nota más alta gana el 2A, y con una más baja, el 2B." : d < 0 ? "Los demás no han cambiado nada. Lo ha decidido la nota que tú has puesto." : "Con esta nota gana el mismo que al saltarla. Con una más baja que 4.6, no.");
    el.querySelectorAll("[data-e]").forEach((y, i) => y.setAttribute("aria-pressed", E[i][1] === null ? x === null : x !== null && Math.abs(x - E[i][1]) < 1e-9));
  }
  el.querySelectorAll("[data-e]").forEach((y, i) => y.onclick = () => { x = E[i][1]; pinta(); });
  q("input").oninput = e => { x = +e.target.value; pinta(); }; pinta();
}
export default { render };
