// arbol.mjs · Una expresión de SymPy es un árbol (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","antes":"e = …","variantes":[{"nombre","codigo","t"}]}
// «visto» (la fórmula en MathML, el texto y el árbol) lo escribe herramientas/graba.py (herramientas/ciencias.py).
const ESTILOS = `
.ar{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ar *{ box-sizing:border-box; min-width:0; } .ar p{ margin:0; }
.ar-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ar-tit{ font:700 18px/1.2 var(--titulo); } .ar-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ar-idea{ color:var(--sub); max-width:72ch; } .ar code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ar-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.ar-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ar-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .ar-b:hover{ background:var(--suave); } .ar-b:focus-visible,.ar input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .ar-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ar-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ar-b.prim:hover{ background:var(--oscuro); } .ar-b:disabled{ opacity:.4; cursor:default; } .ar-n{ font:600 13px var(--titulo); color:var(--banda); }
.ar-narr{ padding:10px 12px; background:var(--suave); } .ar svg{ display:block; width:100%; height:auto; margin:0 auto; }
.ar-fo{ font-size:24px; overflow-x:auto; overflow-y:hidden; padding:6px 2px; text-align:center; } .ar-di{ overflow-x:auto; } .ar text{ font:500 17px var(--mono); text-anchor:middle; dominant-baseline:central; } .ar line{ stroke:#777; stroke-width:1.5; } .ar .op{ fill:var(--acento); } .ar .op + text{ fill:#fff; font-weight:600; } .ar .ho{ fill:#fff; stroke:var(--tinta); stroke-width:1.5; }
@container (max-width:560px){ .ar-fo{ font-size:20px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="ar"><div class="ar-cab"><span class="ar-tit">' + esc(m.get("titulo") || "") + '</span><span class="ar-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="ar-idea">' + md(m.get("idea") || "") + "</p>";
// Reserva en cada caja el alto del caso más grande, para que nada salte al cambiar.
function reserva(cajas, casos, pon, vuelve) {
  let ancho = 0; const mide = () => { const w = cajas[0].clientWidth; if (!w || w === ancho) return; ancho = w; const h = cajas.map(() => 0); cajas.forEach(c => { c.style.minHeight = "0"; });
    casos.forEach(k => { pon(k); cajas.forEach((c, i) => { h[i] = Math.max(h[i], c.offsetHeight); }); }); cajas.forEach((c, i) => { c.style.minHeight = h[i] + "px"; }); vuelve(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(cajas[0]); const F = document.fonts, letras = () => { ancho = 0; mide(); }; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
const U = 58, V = 66;
function coloca(n, x, y, S) {             // cada hoja ocupa una columna; un padre va en medio de sus hijos
  const h = n[1].map(c => { const r = coloca(c, x, y + 1, S); x = r.fin; return r; }), cx = h.length ? (h[0].cx + h[h.length - 1].cx) / 2 : x + .5, yo = { cx, y, t: n[0], op: h.length > 0, fin: h.length ? x : x + 1 };
  h.forEach(c => S.r.push([yo, c])); S.n.push(yo); return yo;
}
function render({ model, el }) {
  const E = model.get("variantes"), D = E.map(v => { const S = { n: [], r: [] }; S.w = coloca(v.visto.arbol, 0, 0, S).fin; S.h = Math.max(...S.n.map(n => n.y)) + 1; return S; }), W = Math.max(6, ...D.map(d => d.w)) * U, H = Math.max(...D.map(d => d.h)) * V;
  el.innerHTML = cabeza(model) + '<div class="ar-fil" role="group" aria-label="Qué operación">' + E.map((v, i) => '<button type="button" class="ar-b" data-v="' + i + '">' + esc(v.nombre) + "</button>").join("") + '</div><pre class="ar-cod"></pre><div class="ar-fo"></div><div class="ar-di"></div><p class="ar-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), C = q(".ar-cod"), F = q(".ar-fo"), I = q(".ar-di"), T = q(".ar-narr"); let k = 0;
  function pon(i) {
    const v = E[i], S = D[i], dx = (W - S.w * U) / 2, X = n => dx + n.cx * U, Y = n => n.y * V + V / 2; C.textContent = (model.get("antes") ? model.get("antes") + "\n" : "") + v.codigo; F.innerHTML = v.visto.formula; T.innerHTML = md(v.t);
    I.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" style="max-width:' + W + 'px" role="img" aria-label="Árbol de ' + esc(v.visto.texto) + '">' + S.r.map(([a, b]) => '<line x1="' + X(a) + '" y1="' + Y(a) + '" x2="' + X(b) + '" y2="' + Y(b) + '"/>').join("") +
      S.n.map(n => { const w = Math.max(36, n.t.length * 10.5 + 14); return '<rect class="' + (n.op ? "op" : "ho") + '" x="' + (X(n) - w / 2) + '" y="' + (Y(n) - 18) + '" width="' + w + '" height="36" rx="' + (n.op ? 18 : 6) + '"/><text x="' + X(n) + '" y="' + Y(n) + '">' + esc(n.t.replace("-", "−")) + "</text>"; }).join("") + "</svg>";
    el.querySelectorAll("[data-v]").forEach((b, j) => b.setAttribute("aria-pressed", j === i));
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { k = +b.dataset.v; pon(k); }); pon(0);
  return reserva([C, F, I, T], E.map((_, i) => i), pon, () => pon(k));
}
export default { render };
