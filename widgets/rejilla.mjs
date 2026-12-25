// rejilla.mjs · Una operación con arrays, escena a escena (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa":"04-ejes","variantes":[{"nombre","codigo","pide":[…],"escenas":[…]}]}
// «pide» dice qué dibujar y «escenas» lo escribe herramientas/graba.py con NumPy (herramientas/escenas.py explica las claves).
const ESTILOS = `
.re{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DDF0ED; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.re *{ box-sizing:border-box; min-width:0; } .re p{ margin:0; }
.re-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .re-tit{ font:700 18px/1.2 var(--titulo); } .re-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.re-idea{ color:var(--sub); max-width:72ch; } .re code{ font:500 13.5px var(--mono); background:var(--fondo); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.re pre{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.re-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.re-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; cursor:pointer; } .re-b:hover{ background:var(--suave); } .re-b:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .re-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .re-b.mo{ font-family:var(--mono); font-weight:500; } .re-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .re-b.prim:hover{ background:var(--oscuro); } .re-b:disabled{ opacity:.4; cursor:default; } .re-n{ font:600 13px var(--titulo); color:var(--banda); }
.re-esc{ display:flex; flex-direction:column; justify-content:center; } .re-bs{ display:flex; flex-wrap:wrap; gap:12px 16px; align-items:center; justify-content:center; } .re-bs.col{ flex-direction:column; align-items:stretch; gap:7px; }
.re-op{ font:700 24px/1 var(--titulo); color:var(--acento); text-align:center; } .re-bs.col .re-op{ text-align:left; padding-left:4px; }
.re-bl{ display:grid; gap:6px; flex:0 1 auto; } .re-bl > div:first-child{ display:flex; gap:10px; align-items:baseline; flex-wrap:wrap; font-size:14px; } .re-bl b{ font:600 14px var(--mono); overflow-wrap:anywhere; } .re-bl small{ font:400 13.5px var(--mono); color:var(--banda); }
.re-g{ display:grid; gap:3px; font:500 15px/1 var(--mono); font-variant-numeric:tabular-nums; } .re-g span{ display:grid; place-items:center; min-height:38px; padding:0 3px; border:1px solid var(--fila); border-radius:5px; background:#fff; transition:background .25s,color .25s,opacity .25s; }
.re-g .et{ border:0; background:none; font:400 13.5px/1.2 var(--texto); color:var(--sub); justify-items:start; min-height:0; padding:0 6px 0 0; } .re-g .et.c{ justify-items:center; padding:0 0 3px; }
.re-g .on{ background:var(--acento); border-color:var(--acento); color:#fff; } .re-g .k{ background:#F6E4E9; border-color:#d9a9b5; } .re-g .ok{ background:var(--verdes); border-color:var(--verde); color:#084f48; font-weight:700; } .re-g .no{ opacity:.38; } .re-g .fan{ border-style:dashed; border-color:var(--banda); background:var(--fondo); color:var(--banda); font-style:italic; } .re-g .mal{ background:#fff; border:2px solid var(--acento); color:var(--acento); font-weight:700; }
.re-g .su{ background:var(--verdes); border-color:var(--verde); color:#084f48; font-weight:700; } .re-g .va{ background:none; border-style:dashed; } .re-g .pi{ margin-top:7px; } .re-g .la{ margin-left:7px; }
.re-g.li{ background:var(--fondo); border-radius:8px; padding:6px; gap:6px; }
.re-err{ background:#F6E4E9; border-radius:8px; padding:10px 13px; font:500 13.5px/1.55 var(--mono); color:var(--oscuro); overflow-wrap:anywhere; margin-top:12px; }
.re-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; }
@container (max-width:560px){ .re-narr{ min-height:9.4em; } .re-g{ font-size:13.5px; } .re-g span{ min-height:34px; padding:0 1px; } .re-bs:not(.col){ flex-direction:column; gap:9px; } .re-g.lar{ font-size:12px; gap:2px; } }
@media (prefers-reduced-motion:reduce){ .re-g span{ transition:none; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
function bloque(b, col) {
  const m = b.v.length, n = b.v[0].length, L = !!b.ef, R = !!b.lado, lar = Math.max(...b.v.flat().map(x => x.length)), cel = Math.max(46, lar * 9.5 + 12);
  const cols = (L ? "auto " : "") + "repeat(" + n + ",minmax(0," + (col ? "1fr" : cel + "px") + "))" + (R ? " minmax(0,64px)" : "");
  let h = "";
  if (b.ec) h += (L ? '<span class="et"></span>' : "") + b.ec.map(x => '<span class="et c">' + esc(x) + "</span>").join("") + (R ? '<span class="et"></span>' : "");
  b.v.forEach((f, i) => {
    h += (L ? '<span class="et">' + esc(b.ef[i]) + "</span>" : "") + f.map((x, j) => '<span class="' + (b.c && b.c[i][j] || "") + '">' + esc(x) + "</span>").join("");
    if (R) h += '<span class="la ' + (b.lado[i] === "" ? "va" : b.c && b.c[i][0] === "mal" ? "mal" : "su") + '">' + esc(b.lado[i]) + "</span>";
  });
  if (b.pie) h += (L ? '<span class="et"></span>' : "") + b.pie.map(x => '<span class="pi ' + (x === "" ? "va" : "su") + '">' + esc(x) + "</span>").join("");
  return '<div class="re-bl"><div>' + (b.n ? "<b>" + esc(b.n) + "</b>" : "") + (b.f ? "<small>" + esc(b.f) + "</small>" : "") + '</div><div class="re-g' + (b.lista ? " li" : "") + (n > 5 && lar > 3 ? " lar" : "") + '" style="grid-template-columns:' + cols + '">' + h + "</div></div>";
}
const escena = s => '<div class="re-bs' + (s.col ? " col" : "") + '">' + s.b.map(p => typeof p === "string" ? '<div class="re-op">' + esc(p) + "</div>" : bloque(p, s.col)).join("") + "</div>" + (s.error ? '<div class="re-err">' + esc(s.error) + "</div>" : "");
// El armazón de una escena: sus signos y sus rejillas, sin mirar qué hay en las celdas.
const armazon = r => [...r.querySelectorAll(".re-bs,.re-op,.re-g")].map(x => x.className + "|" + (x.classList.contains("re-op") ? x.textContent : x.getAttribute("style"))).join(";");
function render({ model, el }) {
  const V = model.get("variantes") || []; let v = 0, k = 0, ancho = 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="re"><div class="re-cab"><span class="re-tit"></span><span class="re-etq"></span></div><p class="re-idea"></p>' +
    (V.length > 1 ? '<div class="re-fil" role="group" aria-label="Qué código">' + V.map((x, i) => '<button type="button" class="re-b' + (x.nombre ? "" : " mo") + '" data-v="' + i + '">' + esc(x.nombre || x.codigo) + "</button>").join("") + "</div>" : "") +
    '<pre></pre><div class="re-esc"></div><p class="re-narr" aria-live="polite"></p><div class="re-fil"><button type="button" class="re-b" data-a aria-label="Paso anterior">◀</button><button type="button" class="re-b prim" data-s>Paso ▶</button><span class="re-n"></span></div></div>';
  const q = s => el.querySelector(s), E = q(".re-esc");
  q(".re-tit").textContent = model.get("titulo") || ""; q(".re-etq").textContent = model.get("etiqueta") || ""; q(".re-idea").innerHTML = md(model.get("idea") || "");
  function pinta() {
    const S = V[v].escenas, s = S[k], nuevo = escena(s), viejos = E.querySelectorAll(".re-g span");
    // Si la escena tiene el mismo armazón y las mismas celdas que la anterior, solo cambian sus colores: así se ve la transición.
    const t = document.createElement("div"); t.innerHTML = nuevo; const nn = t.querySelectorAll(".re-g span");
    if (nn.length === viejos.length && [...nn].every((x, i) => x.classList.contains("et") === viejos[i].classList.contains("et")) && armazon(t) === armazon(E) && !s.error && !E.querySelector(".re-err")) { nn.forEach((x, i) => { viejos[i].className = x.className; viejos[i].textContent = x.textContent; }); const a = t.querySelectorAll(".re-bl > div:first-child"); E.querySelectorAll(".re-bl > div:first-child").forEach((x, i) => { x.innerHTML = a[i].innerHTML; }); }
    else E.innerHTML = nuevo;
    q("pre").textContent = V[v].codigo; q(".re-narr").innerHTML = md(s.t); q(".re-n").textContent = "Paso " + (k + 1) + " de " + S.length;
    q("[data-a]").disabled = k === 0; q("[data-s]").textContent = k < S.length - 1 ? "Paso ▶" : "Otra vez ↺";
    el.querySelectorAll("[data-v]").forEach((b, i) => b.setAttribute("aria-pressed", i === v));
  }
  function mide() {
    const w = E.clientWidth; if (!w || w === ancho) return; ancho = w; const P = q("pre"), N = q(".re-narr"), T = [E, P, N], h = [0, 0, 0]; T.forEach(x => { x.style.minHeight = "0"; });
    V.forEach(x => { P.textContent = x.codigo; x.escenas.forEach(s => { E.innerHTML = escena(s); N.innerHTML = md(s.t); T.forEach((y, i) => { h[i] = Math.max(h[i], y.offsetHeight); }); }); });
    T.forEach((x, i) => { x.style.minHeight = h[i] + "px"; }); E.innerHTML = ""; pinta();
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { v = +b.dataset.v; k = 0; pinta(); });
  q("[data-a]").onclick = () => { k--; pinta(); if (!k) q("[data-s]").focus({ preventScroll: true }); }; q("[data-s]").onclick = () => { k = (k + 1) % V[v].escenas.length; pinta(); };
  pinta(); const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(E);
  const letras = () => { ancho = 0; mide(); }, F = document.fonts; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
export default { render };
