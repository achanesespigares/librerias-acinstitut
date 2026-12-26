// aplana.mjs · De un JSON a una tabla: toca una celda y mira de qué línea sale (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","archivo":"clase.json","filas":2,"variantes":[{"nombre","codigo","t"}]}
// «lineas», «columnas» y «filas» (cada celda, con su línea) los escribe herramientas/graba.py (herramientas/fuera.py).
const ESTILOS = `
.ap{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ap *{ box-sizing:border-box; min-width:0; } .ap p{ margin:0; }
.ap-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ap-tit{ font:700 18px/1.2 var(--titulo); } .ap-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ap-idea{ color:var(--sub); max-width:72ch; } .ap code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ap-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.ap-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ap-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .ap-b:hover{ background:var(--suave); } .ap-b:focus-visible,.ap input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .ap-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ap-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ap-b.prim:hover{ background:var(--oscuro); } .ap-b:disabled{ opacity:.4; cursor:default; } .ap-n{ font:600 13px var(--titulo); color:var(--banda); }
.ap-narr{ padding:10px 12px; background:var(--suave); } .ap svg{ display:block; width:100%; height:auto; margin:0 auto; }
.ap-dos{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.35fr); gap:14px; align-items:start; } .ap-js{ margin:0; font:400 13.5px/1.6 var(--mono); background:var(--fondo); border-radius:8px; padding:10px 0; overflow-x:auto; } .ap-js span{ display:block; padding:0 12px; white-space:pre; color:var(--tinta); border-left:4px solid transparent; } .ap-js .ah{ background:#F6E4E9; border-left-color:var(--acento); font-weight:600; }
.ap-ta{ overflow-x:auto; } .ap table{ border-collapse:collapse; margin:0; width:100%; font:400 14px var(--mono); display:table; } .ap th{ text-align:left; font-weight:600; padding:7px 8px; border-bottom:2px solid var(--tinta); white-space:nowrap; background:#fff; color:var(--tinta); } .ap td{ padding:0; border-bottom:1px solid var(--fila); background:#fff; } .ap td button{ all:unset; box-sizing:border-box; display:block; width:100%; min-height:44px; padding:11px 8px; cursor:pointer; overflow-wrap:anywhere; color:var(--tinta); } .ap td button:hover{ background:var(--suave); } .ap td button:focus-visible{ outline:3px solid var(--acento); outline-offset:-3px; } .ap td button[aria-pressed=true]{ background:#F6E4E9; box-shadow:inset 0 0 0 2px var(--acento); }
@container (max-width:640px){ .ap-dos{ grid-template-columns:minmax(0,1fr); } .ap-ta{ min-height:152px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="ap"><div class="ap-cab"><span class="ap-tit">' + esc(m.get("titulo") || "") + '</span><span class="ap-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="ap-idea">' + md(m.get("idea") || "") + "</p>";
// Reserva en cada caja el alto del caso más grande, para que nada salte al cambiar.
function reserva(cajas, casos, pon, vuelve) {
  let ancho = 0; const mide = () => { const w = cajas[0].clientWidth; if (!w || w === ancho) return; ancho = w; const h = cajas.map(() => 0); cajas.forEach(c => { c.style.minHeight = "0"; });
    casos.forEach(k => { pon(k); cajas.forEach((c, i) => { h[i] = Math.max(h[i], c.offsetHeight); }); }); cajas.forEach((c, i) => { c.style.minHeight = h[i] + "px"; }); vuelve(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(cajas[0]); const F = document.fonts, letras = () => { ancho = 0; mide(); }; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
function render({ model, el }) {
  const E = model.get("variantes"), J = model.get("lineas"); let k = 0, c = [0, 2];
  el.innerHTML = cabeza(model) + '<div class="ap-fil" role="group" aria-label="Cómo se hace la tabla">' + E.map((x, i) => '<button type="button" class="ap-b" data-v="' + i + '">' + esc(x.nombre) + '</button>').join("") + '</div><pre class="ap-cod"></pre><div class="ap-dos"><pre class="ap-js">' + J.map(l => "<span>" + esc(l) + "</span>").join("") + '</pre><div class="ap-ta"></div></div><p class="ap-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), C = q(".ap-cod"), T = q(".ap-ta"), N = q(".ap-narr"), L = el.querySelectorAll(".ap-js span");
  function marca() { const s = E[k].filas[c[0]][c[1]][1]; L.forEach((l, i) => l.classList.toggle("ah", i >= s[0] && i <= s[1])); T.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === c.join())); }
  function pon(i) {
    const x = E[i]; C.textContent = x.codigo; N.innerHTML = md(x.t); el.querySelectorAll("[data-v]").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    T.innerHTML = "<table><thead><tr>" + x.columnas.map(n => "<th>" + esc(n) + "</th>").join("") + "</tr></thead><tbody>" + x.filas.map((f, a) => "<tr>" + f.map((v, b) => '<td><button type="button" data-c="' + a + "," + b + '">' + esc(v[0]) + "</button></td>").join("") + "</tr>").join("") + "</tbody></table>";
    T.querySelectorAll("button").forEach(b => b.onclick = () => { c = b.dataset.c.split(",").map(Number); marca(); });
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { k = +b.dataset.v; c = [0, 2]; pon(k); marca(); }); pon(0); marca();
  return reserva([C, T, N], E.map((_, i) => i), pon, () => { pon(k); marca(); });
}
export default { render };
