// residuos.mjs · La misma recta ajustada de cuatro maneras, y lo que falla cada punto (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","casos":[{"nombre","eje":"T"|"T2","limpia":true,"cero":false,"t"}]}
// «puntos», «recta», «fallos» y «g» los escribe herramientas/graba.py con curve_fit (herramientas/proyectos.py).
const ESTILOS = `
.re{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.re *{ box-sizing:border-box; min-width:0; } .re p{ margin:0; }
.re-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .re-tit{ font:700 18px/1.2 var(--titulo); } .re-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.re-idea{ color:var(--sub); max-width:72ch; } .re code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.re-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.re-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.re-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .re-b:hover{ background:var(--suave); } .re-b:focus-visible,.re input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .re-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .re-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .re-b.prim:hover{ background:var(--oscuro); } .re-b:disabled{ opacity:.4; cursor:default; } .re-n{ font:600 13px var(--titulo); color:var(--banda); }
.re-narr{ padding:10px 12px; background:var(--suave); } .re svg{ display:block; width:100%; height:auto; margin:0 auto; }
.re svg{ max-width:640px; } .re text{ font:400 14px var(--texto); fill:#333; } .re .ej{ stroke:#777; } .re .ma{ stroke:#e4e4e4; } .re .li{ stroke:var(--tinta); stroke-width:2.5; } .re .ba{ stroke:var(--acento); stroke-width:2; } .re .pu{ fill:var(--acento); } .re .fr{ fill:#EAF3EC; } .re .ti{ font-weight:700; fill:#111; } .re .ma2{ stroke:#E07A2F; stroke-width:3; }
.re-g{ font:600 16px var(--titulo); } .re-g b{ font:600 22px var(--mono); color:var(--acento); } @container (max-width:560px){ .re text{ font-size:21px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="re"><div class="re-cab"><span class="re-tit">' + esc(m.get("titulo") || "") + '</span><span class="re-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="re-idea">' + md(m.get("idea") || "") + "</p>";
// Reserva en cada caja el alto del caso más grande, para que nada salte al cambiar.
function reserva(cajas, casos, pon, vuelve) {
  let ancho = 0; const mide = () => { const w = cajas[0].clientWidth; if (!w || w === ancho) return; ancho = w; const h = cajas.map(() => 0); cajas.forEach(c => { c.style.minHeight = "0"; });
    casos.forEach(k => { pon(k); cajas.forEach((c, i) => { h[i] = Math.max(h[i], c.offsetHeight); }); }); cajas.forEach((c, i) => { c.style.minHeight = h[i] + "px"; }); vuelve(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(cajas[0]); const F = document.fonts, letras = () => { ancho = 0; mide(); }; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
const N = x => String(x).replace("-", "−");
function render({ model, el }) {
  const E = model.get("casos"), W = 640, L = 62, D = 14, X = x => L + x / 1.02 * (W - L - D); let k = 0;
  el.innerHTML = cabeza(model) + '<div class="re-fil" role="group" aria-label="Qué recta">' + E.map((x, i) => '<button type="button" class="re-b" data-v="' + i + '">' + esc(x.nombre) + '</button>').join("") + '</div><svg viewBox="0 0 ' + W + ' 520" role="img"></svg><p class="re-g"></p><p class="re-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), S = q("svg"), A = q(".re-g"), T = q(".re-narr");
  function pon(i) {
    const e = E[i], [a, b] = e.recta, es2 = e.eje !== "T", alto = es2 ? 4.4 : 2.2, paso = es2 ? 1 : .5, Y = y => 290 - y / alto * 256, m = Math.max(3, Math.ceil(Math.max(...e.fallos.map(Math.abs)))), Z = z => 412 - z / (m * 1.12) * 62;
    let s = '<text class="ti" x="' + L + '" y="20">' + (es2 ? "T², en segundos al cuadrado" : "T, en segundos") + "</text>"; for (let y = 0; y <= alto; y += paso) s += '<line class="ma" x1="' + L + '" x2="' + (W - D) + '" y1="' + Y(y) + '" y2="' + Y(y) + '"/><text x="' + (L - 9) + '" y="' + (Y(y) + 5) + '" text-anchor="end">' + y + "</text>";
    s += '<line class="ej" x1="' + L + '" x2="' + L + '" y1="30" y2="290"/><line class="li" x1="' + X(0) + '" y1="' + Y(b) + '" x2="' + X(1.02) + '" y2="' + Y(a * 1.02 + b) + '"/>' + e.puntos.map(([x, y, d]) => '<line class="ba" x1="' + X(x) + '" x2="' + X(x) + '" y1="' + Y(y - d) + '" y2="' + Y(y + d) + '"/><circle class="pu" cx="' + X(x) + '" cy="' + Y(y) + '" r="5.5"/>').join("");
    s += '<text class="ti" x="' + L + '" y="334">Lo que falla cada punto, en dudas</text><rect class="fr" x="' + L + '" width="' + (W - L - D) + '" y="' + Z(1) + '" height="' + (Z(-1) - Z(1)) + '"/><line class="ej" x1="' + L + '" x2="' + (W - D) + '" y1="' + Z(0) + '" y2="' + Z(0) + '"/>' + [m, 0, -m].map(z => '<text x="' + (L - 9) + '" y="' + (Z(z) + 5) + '" text-anchor="end">' + N(z) + "</text>").join("");
    s += e.puntos.map(([x], j) => '<line class="ma2" x1="' + X(x) + '" x2="' + X(x) + '" y1="' + Z(0) + '" y2="' + Z(e.fallos[j]) + '"/><circle class="pu" cx="' + X(x) + '" cy="' + Z(e.fallos[j]) + '" r="5.5"/>').join("") + [0, .2, .4, .6, .8, 1].map(x => '<text x="' + X(x) + '" y="500" text-anchor="middle">' + x + (x === 1 ? " m" : "") + "</text>").join("");
    S.innerHTML = s; S.setAttribute("aria-label", e.nombre + ". Fallos de los seis puntos, en dudas: " + e.fallos.map(N).join(", ")); A.innerHTML = e.g ? "g = <b>" + e.g[0] + " ± " + e.g[1] + "</b> m/s²" : "Así no sale ninguna g."; T.innerHTML = md(e.t); el.querySelectorAll("[data-v]").forEach((x, j) => x.setAttribute("aria-pressed", j === i));
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { k = +b.dataset.v; pon(k); }); pon(0); return reserva([A, T], E.map((_, i) => i), pon, () => pon(k));
}
export default { render };
