// despeja.mjs · La misma fórmula, despejada para la letra que toques (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","formulas":[{"nombre","ley":"sp.Eq(…)","letras":[{"letra","t"}]}]}
// «escrita», «sale» (MathML) y «texto» los escribe herramientas/graba.py con sp.solve, y comprueba cada solución.
const ESTILOS = `
.de{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.de *{ box-sizing:border-box; min-width:0; } .de p{ margin:0; }
.de-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .de-tit{ font:700 18px/1.2 var(--titulo); } .de-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.de-idea{ color:var(--sub); max-width:72ch; } .de code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.de-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.de-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.de-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .de-b:hover{ background:var(--suave); } .de-b:focus-visible,.de input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .de-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .de-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .de-b.prim:hover{ background:var(--oscuro); } .de-b:disabled{ opacity:.4; cursor:default; } .de-n{ font:600 13px var(--titulo); color:var(--banda); }
.de-narr{ padding:10px 12px; background:var(--suave); } .de svg{ display:block; width:100%; height:auto; margin:0 auto; }
.de-fo{ font-size:26px; overflow-x:auto; overflow-y:hidden; padding:8px 2px; text-align:center; } .de-sa{ border:1.5px solid var(--acento); border-radius:8px; display:grid; align-content:center; } .de-b math{ font-size:19px; } .de-b.le{ border-radius:8px; }
@container (max-width:560px){ .de-fo{ font-size:21px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="de"><div class="de-cab"><span class="de-tit">' + esc(m.get("titulo") || "") + '</span><span class="de-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="de-idea">' + md(m.get("idea") || "") + "</p>";
// Reserva en cada caja el alto del caso más grande, para que nada salte al cambiar.
function reserva(cajas, casos, pon, vuelve) {
  let ancho = 0; const mide = () => { const w = cajas[0].clientWidth; if (!w || w === ancho) return; ancho = w; const h = cajas.map(() => 0); cajas.forEach(c => { c.style.minHeight = "0"; });
    casos.forEach(k => { pon(k); cajas.forEach((c, i) => { h[i] = Math.max(h[i], c.offsetHeight); }); }); cajas.forEach((c, i) => { c.style.minHeight = h[i] + "px"; }); vuelve(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(cajas[0]); const F = document.fonts, letras = () => { ancho = 0; mide(); }; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
function render({ model, el }) {
  const L = model.get("formulas"), casos = L.flatMap((f, i) => f.letras.map((_, j) => [i, j]));
  el.innerHTML = cabeza(model) + '<div class="de-fil" role="group" aria-label="Qué fórmula">' + L.map((f, i) => '<button type="button" class="de-b" data-f="' + i + '">' + esc(f.nombre) + "</button>").join("") + '</div><div class="de-fo de-ley"></div><div class="de-fil" role="group" aria-label="Qué letra despejar"><span class="de-n">Despeja</span><span class="de-fil de-les"></span></div><pre class="de-cod"></pre><div class="de-fo de-sa" aria-live="polite"></div><p class="de-narr"></p></div>';
  const q = s => el.querySelector(s), A = q(".de-ley"), B = q(".de-les"), C = q(".de-cod"), S = q(".de-sa"), T = q(".de-narr"); let f = 0, l = 0;
  function pon([i, j]) {
    const F = L[i], x = F.letras[j]; A.innerHTML = F.escrita; if (B.dataset.f !== String(i)) { B.dataset.f = i; B.innerHTML = F.letras.map((y, n) => '<button type="button" class="de-b le" data-l="' + n + '" aria-label="' + esc(y.letra) + '">' + y.escrita + "</button>").join(""); B.querySelectorAll("button").forEach(b => b.onclick = () => { l = +b.dataset.l; pon([f, l]); }); }
    C.textContent = "ley = " + F.ley + "\nsp.solve(ley, " + x.letra + ")"; S.innerHTML = x.sale.map(z => z.replace("<mrow>", "<mrow>" + x.escrita.replace(/<\/?math[^>]*>/g, "") + "<mo>=</mo>")).join("<br>"); T.innerHTML = md(x.t);
    B.querySelectorAll("button").forEach((b, n) => b.setAttribute("aria-pressed", n === j)); el.querySelectorAll("[data-f]").forEach(b => b.tagName === "BUTTON" && b.setAttribute("aria-pressed", +b.dataset.f === i));
  }
  el.querySelectorAll("button[data-f]").forEach(b => b.onclick = () => { f = +b.dataset.f; l = L[f].letras.length > 1 ? 1 : 0; pon([f, l]); }); l = 1; pon([0, 1]);
  return reserva([A, B, C, S, T], casos, pon, () => pon([f, l]));
}
export default { render };
