// tres.mjs · La misma pregunta, con pandas, con Polars y con DuckDB (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","preguntas":[{"nombre","con":[{"libreria","codigo","t"}]}]}
// «sale» lo escribe herramientas/graba.py, que falla si las tres no contestan lo mismo (herramientas/fuera.py).
const ESTILOS = `
.ts{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ts *{ box-sizing:border-box; min-width:0; } .ts p{ margin:0; }
.ts-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ts-tit{ font:700 18px/1.2 var(--titulo); } .ts-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ts-idea{ color:var(--sub); max-width:72ch; } .ts code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ts-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.ts-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ts-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .ts-b:hover{ background:var(--suave); } .ts-b:focus-visible,.ts input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .ts-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ts-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ts-b.prim:hover{ background:var(--oscuro); } .ts-b:disabled{ opacity:.4; cursor:default; } .ts-n{ font:600 13px var(--titulo); color:var(--banda); }
.ts-narr{ padding:10px 12px; background:var(--suave); } .ts svg{ display:block; width:100%; height:auto; margin:0 auto; }
.ts-sa{ margin:0; font:400 13.5px/1.3 "DejaVu Sans Mono",Menlo,var(--mono); background:#fff; color:var(--tinta); border:1.5px solid var(--fila); border-radius:8px; padding:11px 14px; white-space:pre; overflow-x:auto; } .ts-li{ border-bottom:1px solid var(--fila); padding-bottom:12px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="ts"><div class="ts-cab"><span class="ts-tit">' + esc(m.get("titulo") || "") + '</span><span class="ts-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="ts-idea">' + md(m.get("idea") || "") + "</p>";
// Reserva en cada caja el alto del caso más grande, para que nada salte al cambiar.
function reserva(cajas, casos, pon, vuelve) {
  let ancho = 0; const mide = () => { const w = cajas[0].clientWidth; if (!w || w === ancho) return; ancho = w; const h = cajas.map(() => 0); cajas.forEach(c => { c.style.minHeight = "0"; });
    casos.forEach(k => { pon(k); cajas.forEach((c, i) => { h[i] = Math.max(h[i], c.offsetHeight); }); }); cajas.forEach((c, i) => { c.style.minHeight = h[i] + "px"; }); vuelve(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(cajas[0]); const F = document.fonts, letras = () => { ancho = 0; mide(); }; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
function render({ model, el }) {
  const E = model.get("preguntas"), casos = E.flatMap((p, i) => p.con.map((_, j) => [i, j])); let a = 0, b = 0;
  el.innerHTML = cabeza(model) + '<div class="ts-fil ts-li" role="group" aria-label="Qué pregunta">' + E.map((p, i) => '<button type="button" class="ts-b" data-p="' + i + '">' + esc(p.nombre) + '</button>').join("") + '</div><div class="ts-fil" role="group" aria-label="Con qué librería">' + E[0].con.map((x, i) => '<button type="button" class="ts-b" data-l="' + i + '">' + esc(x.libreria) + '</button>').join("") + '</div><pre class="ts-cod"></pre><pre class="ts-sa" tabindex="0"></pre><p class="ts-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), C = q(".ts-cod"), S = q(".ts-sa"), N = q(".ts-narr");
  function pon([i, j]) { const x = E[i].con[j]; C.textContent = x.escrito || x.codigo; S.textContent = x.sale; N.innerHTML = md(x.t); el.querySelectorAll("[data-p]").forEach((z, n) => z.setAttribute("aria-pressed", n === i)); el.querySelectorAll("[data-l]").forEach((z, n) => z.setAttribute("aria-pressed", n === j)); }
  el.querySelectorAll("[data-p]").forEach(z => z.onclick = () => { a = +z.dataset.p; pon([a, b]); }); el.querySelectorAll("[data-l]").forEach(z => z.onclick = () => { b = +z.dataset.l; pon([a, b]); }); pon([0, 0]);
  return reserva([C, S, N], casos, pon, () => pon([a, b]));
}
export default { render };
