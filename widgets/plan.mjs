// plan.mjs · Qué trozos de un Parquet hace falta leer (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","preguntas":[{"nombre","codigo","usa":["…"],"desde":"2026-12-01","t"}]}
// «columnas», «grupos», «lee» y «mb» los escribe herramientas/graba.py con un Parquet de verdad (herramientas/fuera.py).
const ESTILOS = `
.pl{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pl *{ box-sizing:border-box; min-width:0; } .pl p{ margin:0; }
.pl-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pl-tit{ font:700 18px/1.2 var(--titulo); } .pl-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pl-idea{ color:var(--sub); max-width:72ch; } .pl code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.pl-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.pl-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.pl-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .pl-b:hover{ background:var(--suave); } .pl-b:focus-visible,.pl input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .pl-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pl-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .pl-b.prim:hover{ background:var(--oscuro); } .pl-b:disabled{ opacity:.4; cursor:default; } .pl-n{ font:600 13px var(--titulo); color:var(--banda); }
.pl-narr{ padding:10px 12px; background:var(--suave); } .pl svg{ display:block; width:100%; height:auto; margin:0 auto; }
.pl-ma{ display:grid; gap:4px; grid-template-columns:7.6em repeat(6,minmax(0,1fr)); align-items:center; font:500 12.5px var(--mono); } .pl-ma i{ display:block; height:26px; border-radius:4px; background:#fff; border:1.5px solid #c4c4c4; } .pl-ma i.si{ background:var(--acento); border-color:var(--acento); } .pl-ma b{ font:600 12px var(--titulo); text-align:center; overflow:hidden; text-overflow:ellipsis; } .pl-ba{ height:18px; border-radius:5px; background:#eee; overflow:hidden; } .pl-ba i{ display:block; height:100%; background:var(--acento); transition:width .25s; } .pl-pa{ font:600 15px var(--titulo); } .pl-pa b{ font:600 21px var(--mono); color:var(--acento); }
@container (max-width:560px){ .pl-ma{ grid-template-columns:3.6em repeat(6,minmax(0,1fr)); font-size:11px; } .pl-ma b{ font-size:10.5px; writing-mode:vertical-rl; transform:rotate(180deg); justify-self:center; text-align:left; overflow:visible; } } @media (prefers-reduced-motion:reduce){ .pl-ba i{ transition:none; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="pl"><div class="pl-cab"><span class="pl-tit">' + esc(m.get("titulo") || "") + '</span><span class="pl-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="pl-idea">' + md(m.get("idea") || "") + "</p>";
// Reserva en cada caja el alto del caso más grande, para que nada salte al cambiar.
function reserva(cajas, casos, pon, vuelve) {
  let ancho = 0; const mide = () => { const w = cajas[0].clientWidth; if (!w || w === ancho) return; ancho = w; const h = cajas.map(() => 0); cajas.forEach(c => { c.style.minHeight = "0"; });
    casos.forEach(k => { pon(k); cajas.forEach((c, i) => { h[i] = Math.max(h[i], c.offsetHeight); }); }); cajas.forEach((c, i) => { c.style.minHeight = h[i] + "px"; }); vuelve(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(cajas[0]); const F = document.fonts, letras = () => { ancho = 0; mide(); }; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
const D = s => s.slice(8, 10) + "/" + s.slice(5, 7);
function render({ model, el }) {
  const E = [{ nombre: "En CSV, siempre", codigo: "pl.scan_csv('ventas.csv')…", csv: true, t: model.get("csv") }, ...model.get("preguntas")], K = model.get("columnas"), G = model.get("grupos"), M = model.get("mb"); let k = 0;
  el.innerHTML = cabeza(model) + '<div class="pl-fil" role="group" aria-label="Qué pregunta">' + E.map((x, i) => '<button type="button" class="pl-b" data-v="' + i + '">' + esc(x.nombre) + '</button>').join("") + '</div><pre class="pl-cod"></pre><div class="pl-ma" role="img"></div><p class="pl-pa"></p><div class="pl-ba"><i></i></div><p class="pl-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), C = q(".pl-cod"), A = q(".pl-ma"), P = q(".pl-pa"), N = q(".pl-narr");
  function pon(i) {
    const x = E[i], mb = x.csv ? M.csv : x.mb; C.textContent = x.codigo; A.innerHTML = "<span></span>" + K.map(c => "<b>" + esc(c) + "</b>").join("") + G.map((g, r) => "<span>" + D(g[0]) + "–" + D(g[1]) + "</span>" + K.map((_, c) => '<i class="' + (x.csv || x.lee[r][c] ? "si" : "") + '"></i>').join("")).join("");
    A.setAttribute("aria-label", x.csv ? "Se leen todas las columnas y todas las filas" : "Se leen " + x.lee.flat().reduce((a, b) => a + b, 0) + " trozos de " + G.length * K.length); P.innerHTML = "Hay que leer <b>" + mb.toFixed(mb < 1 ? 2 : 1) + " MB</b> de " + (x.csv ? M.csv : M.parquet).toFixed(1); q(".pl-ba i").style.width = 100 * mb / M.csv + "%"; N.innerHTML = md(x.t); el.querySelectorAll("[data-v]").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { k = +b.dataset.v; pon(k); }); pon(0);
  return reserva([C, A, P, N], E.map((_, i) => i), pon, () => pon(k));
}
export default { render };
