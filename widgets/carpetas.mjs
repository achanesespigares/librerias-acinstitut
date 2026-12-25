// carpetas.mjs · Dos proyectos y dónde acaba lo que instalas (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","modos":[{"nombre","pasos":[{"donde","orden","dice":[…],"comun":"3.1.2","nuevo":{"v","sale","va":"bien|mal|calla"},"viejo":{…},"texto"}]}]}
// «comun» es la carpeta compartida; «v», lo que hay en la carpeta de ese proyecto ("" si está vacía). Sin ninguna de las dos, no se dibuja.
const ESTILOS = `
.ca{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DDF0ED; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ca *{ box-sizing:border-box; min-width:0; } .ca p{ margin:0; }
.ca-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ca-tit{ font:700 18px/1.2 var(--titulo); } .ca-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ca-idea{ color:var(--sub); max-width:72ch; } .ca code{ font:500 13.5px var(--mono); background:var(--fondo); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ca-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ca-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; cursor:pointer; } .ca-b:hover{ background:var(--suave); } .ca-b:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .ca-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ca-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ca-b.prim:hover{ background:var(--oscuro); } .ca-b:disabled{ opacity:.4; cursor:default; } .ca-n{ font:600 13px var(--titulo); color:var(--banda); }
.ca-ter{ background:#1d1a1b; color:#f3eeee; border-radius:8px; padding:12px 14px; font:400 14px/1.65 var(--mono); overflow-wrap:anywhere; } .ca-ter small{ display:block; font:600 12.5px/1.6 var(--titulo); color:#c9bcbf; } .ca-ter i{ font-style:normal; color:#f0a9b8; } .ca-ter span{ display:block; color:#c9bcbf; }
.ca-ps{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }
.ca-p{ border:2px solid var(--tinta); border-radius:9px; padding:12px; display:grid; gap:10px; align-content:start; } .ca-p > b{ font:700 16px/1.2 var(--titulo); } .ca-p > b small{ display:block; font:400 14px/1.4 var(--texto); color:var(--banda); margin-top:3px; }
.ca-c{ border:2px dashed var(--banda); border-radius:8px; padding:10px 12px; display:flex; flex-wrap:wrap; gap:6px 10px; align-items:center; font-size:14px; } .ca-c em{ font-style:normal; color:var(--banda); } .ca-c strong{ background:var(--tinta); color:#fff; border-radius:6px; padding:3px 9px; font:600 14px/1.5 var(--mono); } .ca-co{ grid-column:1/-1; justify-content:center; }
.ca-s{ border-radius:8px; padding:9px 12px; background:var(--fondo); font-size:14.5px; min-height:4.1em; } .ca-s b{ display:block; } .ca-s.bien{ background:var(--verdes); } .ca-s.bien b{ color:var(--verde); } .ca-s.mal,.ca-s.calla{ background:#F6E4E9; } .ca-s.mal b,.ca-s.calla b{ color:var(--acento); }
.ca-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ca-ps{ gap:10px; } .ca-p{ padding:9px; } .ca-s{ min-height:6.6em; padding:8px; } .ca-narr{ min-height:9.4em; } .ca-c{ padding:8px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const DICE = { bien: "Funciona", mal: "Se para", calla: "Da otro resultado" };
function render({ model, el }) {
  const M = model.get("modos") || []; let m = 0, k = 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ca"><div class="ca-cab"><span class="ca-tit"></span><span class="ca-etq"></span></div><p class="ca-idea"></p><div class="ca-fil" role="group" aria-label="Dónde se instala">' +
    M.map((x, i) => '<button type="button" class="ca-b" data-m="' + i + '">' + esc(x.nombre) + "</button>").join("") + '</div><div class="ca-ter"></div><div class="ca-ps"></div><p class="ca-narr" aria-live="polite"></p><div class="ca-fil"><button type="button" class="ca-b" data-a aria-label="Paso anterior">◀</button><button type="button" class="ca-b prim" data-s>Paso ▶</button><span class="ca-n"></span></div></div>';
  const q = s => el.querySelector(s), ter = q(".ca-ter");
  q(".ca-tit").textContent = model.get("titulo") || ""; q(".ca-etq").textContent = model.get("etiqueta") || ""; q(".ca-idea").innerHTML = md(model.get("idea") || "");
  const consola = p => "<small>" + esc(p.donde) + "</small><i>$</i> " + esc(p.orden) + (p.dice || []).map(l => "<span>" + esc(l) + "</span>").join("");
  const caja = (n, v) => '<div class="ca-c' + (n === "comun" ? " ca-co" : "") + '">' + (n === "comun" ? "<span>La carpeta de Python, para todos</span>" : "<code>.venv</code>") + (v ? "<strong>pandas " + esc(v) + "</strong>" : "<em>sin pandas</em>") + "</div>";
  const carta = (n, t, s, x) => '<section class="ca-p"><b>' + t + "<small>" + s + "</small></b>" + (x && x.v !== undefined ? caja("", x.v) : "") + '<div class="ca-s ' + (x && x.va || "") + '">' + (x && x.va ? "<b>" + DICE[x.va] + "</b>" + md(x.sale) : "Todavía no se ha ejecutado.") + "</div></section>";
  function pinta() {
    const P = M[m].pasos, p = P[k];
    ter.innerHTML = consola(p);
    q(".ca-ps").innerHTML = carta("nuevo", "Proyecto nuevo", "Usa algo que llegó con pandas 3", p.nuevo) + carta("viejo", "Proyecto viejo", "Escrito con pandas 2", p.viejo) + (p.comun !== undefined ? caja("comun", p.comun) : "");
    q(".ca-narr").innerHTML = md(p.texto); q(".ca-n").textContent = "Paso " + (k + 1) + " de " + P.length;
    q("[data-a]").disabled = k === 0; q("[data-s]").textContent = k < P.length - 1 ? "Paso ▶" : "Otra vez ↺";
    el.querySelectorAll("[data-m]").forEach((b, i) => b.setAttribute("aria-pressed", i === m));
  }
  // La consola guarda el sitio de su salida más larga: así lo de abajo no salta al dar un paso.
  let ancho = 0;
  function mide() {
    const w = ter.clientWidth; if (!w || w === ancho) return; ancho = w; ter.style.minHeight = ""; let h = 0;
    M.forEach(x => x.pasos.forEach(p => { ter.innerHTML = consola(p); h = Math.max(h, ter.offsetHeight); })); ter.style.minHeight = h + "px"; pinta();
  }
  el.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { m = +b.dataset.m; k = 0; pinta(); });
  q("[data-a]").onclick = () => { k--; pinta(); if (!k) q("[data-s]").focus({ preventScroll: true }); }; q("[data-s]").onclick = () => { k = (k + 1) % M[m].pasos.length; pinta(); };
  pinta(); const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(ter); return () => ro.disconnect();
}
export default { render };
