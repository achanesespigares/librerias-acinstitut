// viaje.mjs · Una petición a un servidor, lo que vuelve y lo que dice requests (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","casos":[{"nombre","url","t","espera":0.5,"apagado":true}]}
// «pide», «vuelve», «dice» y «error» los escribe herramientas/graba.py, preguntando a un servidor de verdad (herramientas/fuera.py).
const ESTILOS = `
.vi{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.vi *{ box-sizing:border-box; min-width:0; } .vi p{ margin:0; }
.vi-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .vi-tit{ font:700 18px/1.2 var(--titulo); } .vi-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.vi-idea{ color:var(--sub); max-width:72ch; } .vi code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.vi-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.vi-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.vi-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .vi-b:hover{ background:var(--suave); } .vi-b:focus-visible,.vi input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .vi-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .vi-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .vi-b.prim:hover{ background:var(--oscuro); } .vi-b:disabled{ opacity:.4; cursor:default; } .vi-n{ font:600 13px var(--titulo); color:var(--banda); }
.vi-narr{ padding:10px 12px; background:var(--suave); } .vi svg{ display:block; width:100%; height:auto; margin:0 auto; }
.vi-dos{ display:grid; grid-template-columns:1fr 1fr; gap:14px; align-items:stretch; } .vi-ca{ border:1.5px solid var(--fila); border-radius:8px; padding:12px; display:flex; flex-direction:column; gap:8px; } .vi-ca h4{ margin:0; font:700 12px/1.2 var(--titulo); letter-spacing:.04em; text-transform:uppercase; color:var(--acento); }
.vi pre{ margin:0; font:400 13px/1.6 var(--mono); background:var(--fondo); color:var(--tinta); padding:9px 11px; border-radius:6px; white-space:pre-wrap; overflow-wrap:anywhere; } .vi-num{ font:700 26px/1 var(--mono); } .vi-num small{ font:600 14px var(--titulo); margin-left:6px; } .vi-num.si{ color:#1B6E3C; } .vi-num.no{ color:#B3261E; }
.vi-di{ list-style:none; margin:0; padding:0; display:grid; gap:6px; } .vi-di li{ margin:0; display:grid; grid-template-columns:1.4em 13em 1fr; gap:8px; align-items:baseline; } .vi-di i{ font:700 15px var(--mono); font-style:normal; } .vi-di .si i{ color:#1B6E3C; } .vi-di .no i{ color:#B3261E; } .vi-di .no span{ font-weight:700; }
@container (max-width:560px){ .vi-dos{ grid-template-columns:1fr; } .vi-di li{ grid-template-columns:1.4em 1fr; } .vi-di li span{ grid-column:2; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="vi"><div class="vi-cab"><span class="vi-tit">' + esc(m.get("titulo") || "") + '</span><span class="vi-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="vi-idea">' + md(m.get("idea") || "") + "</p>";
// Reserva en cada caja el alto del caso más grande, para que nada salte al cambiar.
function reserva(cajas, casos, pon, vuelve) {
  let ancho = 0; const mide = () => { const w = cajas[0].clientWidth; if (!w || w === ancho) return; ancho = w; const h = cajas.map(() => 0); cajas.forEach(c => { c.style.minHeight = "0"; });
    casos.forEach(k => { pon(k); cajas.forEach((c, i) => { h[i] = Math.max(h[i], c.offsetHeight); }); }); cajas.forEach((c, i) => { c.style.minHeight = h[i] + "px"; }); vuelve(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(cajas[0]); const F = document.fonts, letras = () => { ancho = 0; mide(); }; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
const CAB = { "Content-Type": "qué es", "Retry-After": "vuelve en estos segundos" };
function render({ model, el }) {
  const E = model.get("casos"); let k = 0;
  el.innerHTML = cabeza(model) + '<div class="vi-fil" role="group" aria-label="Qué caso">' + E.map((x, i) => '<button type="button" class="vi-b" data-v="' + i + '">' + esc(x.nombre) + '</button>').join("") + '</div><pre class="vi-cod"></pre><div class="vi-dos"><div class="vi-ca" data-a></div><div class="vi-ca" data-b></div></div><div class="vi-ca" data-c></div><p class="vi-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), Z = [q(".vi-cod"), q("[data-a]"), q("[data-b]"), q("[data-c]"), q(".vi-narr")];
  function pon(i) {
    const x = E[i], v = x.vuelve; Z[0].textContent = "r = requests.get('" + x.url + "', timeout=10)"; Z[1].innerHTML = "<h4>Lo que pides</h4><pre>" + esc(x.pide) + "</pre>";
    Z[2].innerHTML = "<h4>Lo que vuelve</h4>" + (v ? '<p class="vi-num ' + (v.codigo < 400 ? "si" : "no") + '">' + v.codigo + "<small>" + esc(v.nombre) + "</small></p>" + v.cabeceras.map(([a, b]) => "<p><code>" + esc(a) + ": " + esc(b) + "</code>" + (CAB[a] ? " · " + CAB[a] : "") + "</p>").join("") + "<pre>" + esc(v.cuerpo) + "</pre>" : '<p class="vi-num no">—<small>Nada</small></p><p>No ha llegado ninguna respuesta. No hay número ni sobre.</p>');
    Z[3].innerHTML = '<h4>Lo que dice requests</h4><ul class="vi-di">' + (v ? x.dice : [["requests.get(…)", x.error, false]]).map(([a, b, si]) => '<li class="' + (si ? "si" : "no") + '"><i aria-hidden="true">' + (si ? "✓" : "✗") + "</i><code>" + esc(a) + "</code><span>" + esc(b) + "</span></li>").join("") + "</ul>"; Z[4].innerHTML = md(x.t);
    el.querySelectorAll("[data-v]").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { k = +b.dataset.v; pon(k); }); pon(0);
  return reserva(Z, E.map((_, i) => i), pon, () => pon(k));
}
export default { render };
