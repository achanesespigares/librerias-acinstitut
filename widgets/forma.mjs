// forma.mjs · La misma información, ancha o larga: cada dato viaja de una tabla a la otra (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","fija":"nombre","larga":["materia","nota"],"vistas":[{"nombre","codigo","texto"}]}; «tabla» la escribe herramientas/graba.py con pandas.
const ESTILOS = `
.fo{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DDF0ED; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.fo *{ box-sizing:border-box; min-width:0; } .fo p{ margin:0; }
.fo-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .fo-tit{ font:700 18px/1.2 var(--titulo); } .fo-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.fo-idea{ color:var(--sub); max-width:72ch; } .fo code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.fo-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.fo-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.fo-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; cursor:pointer; } .fo-b:hover{ background:var(--suave); } .fo-b:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .fo-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .fo-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .fo-b.prim:hover{ background:var(--oscuro); } .fo-b:disabled{ opacity:.4; cursor:default; } .fo-n{ font:600 13px var(--titulo); color:var(--banda); }
.fo-narr{ padding:10px 12px; background:var(--suave); }
.fo table{ border-collapse:separate; border-spacing:0; margin:0; width:auto; font:400 14px/1.2 var(--mono); font-variant-numeric:tabular-nums; } .fo th,.fo td{ border:0; border-bottom:1px solid var(--fila); padding:8px 10px; text-align:left; background:#fff; color:var(--tinta); white-space:nowrap; font-weight:400; } .fo thead th{ font-weight:600; border-bottom:2px solid var(--tinta); } .fo .n{ text-align:right; } .fo .na{ font-style:italic; color:var(--banda); }
.fo-ta{ display:grid; justify-content:center; align-content:start; overflow:clip; } .fo td[data-d]{ cursor:pointer; padding:0; } .fo td[data-d] button{ font:inherit; color:inherit; background:none; border:0; width:100%; min-height:33px; padding:8px 10px; text-align:inherit; cursor:pointer; } .fo td[data-d] button:focus-visible{ outline:3px solid var(--tinta); outline-offset:-3px; }
.fo .m0{ background:#F6E4E9; } .fo .m1{ background:#DDF0ED; } .fo .m2{ background:#ECE9F7; } .fo .sel{ background:var(--acento) !important; color:#fff !important; font-weight:700; }
@container (max-width:560px){ .fo table{ font-size:13.5px; } .fo-n{ min-height:3.2em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
function render({ model, el }) {
  const V = model.get("vistas"), K = model.get("fija"), [CM, CV] = model.get("larga"), A = V[0].tabla, M = A.cols.filter(c => c !== K); let v = 0, sel = null, ancho = 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="fo"><div class="fo-cab"><span class="fo-tit">' + esc(model.get("titulo") || "") + '</span><span class="fo-etq">' + esc(model.get("etiqueta") || "") + '</span></div><p class="fo-idea">' + md(model.get("idea") || "") + "</p>" +
    '<div class="fo-fil" role="group" aria-label="Qué forma">' + V.map((x, i) => '<button type="button" class="fo-b" data-v="' + i + '">' + esc(x.nombre) + "</button>").join("") + '</div><pre class="fo-cod"></pre><div class="fo-ta"></div><p class="fo-n" aria-live="polite"></p><p class="fo-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), E = q(".fo-ta"), P = q(".fo-cod"), T = q(".fo-narr");
  function dibuja() {
    const t = V[v].tabla, larga = t.cols.includes(CM), col = c => t.cols.indexOf(c), cl = m => "m" + M.indexOf(m), s = (n, m) => sel && sel[0] === n && sel[1] === m;
    const dato = (n, m, x, num) => '<td data-d="' + esc(n + "|" + m) + '" data-o="v|' + esc(n + "|" + m) + '" class="' + (num ? "n " : "") + cl(m) + (s(n, m) ? " sel" : "") + '"><button type="button" aria-label="' + esc(n + ", " + m + ": " + x) + '" aria-pressed="' + !!s(n, m) + '">' + esc(x) + "</button></td>";
    E.innerHTML = "<table><thead><tr>" + t.cols.map((c, j) => '<th class="' + (t.num[j] ? "n " : "") + (M.includes(c) ? cl(c) + (sel && sel[1] === c ? " sel" : "") : "") + '"' + (M.includes(c) ? ' data-o="m|' + esc(c) + '"' : "") + ">" + esc(c) + "</th>").join("") + "</tr></thead><tbody>" + t.f.map(f => {
      const n = f[col(K)]; return "<tr>" + f.map((x, j) => { const c = t.cols[j]; if (c === K) return '<td data-o="n|' + esc(n) + '" class="' + (sel && sel[0] === n && (!larga || s(n, f[col(CM)])) ? "sel" : "") + '">' + esc(x) + "</td>"; if (larga && c === CM) return '<td data-o="m|' + esc(x) + '" class="' + cl(x) + (s(n, x) ? " sel" : "") + '">' + esc(x) + "</td>"; return larga ? dato(n, f[col(CM)], x, t.num[j]) : dato(n, c, x, t.num[j]); }).join("") + "</tr>";
    }).join("") + "</tbody></table>";
    E.querySelectorAll("td[data-d]").forEach(d => d.firstChild.onclick = () => { const [n, m] = d.dataset.d.split("|"); sel = s(n, m) ? null : [n, m]; dibuja(); pie(); const z = [...E.querySelectorAll("td[data-d]")].find(y => y.dataset.d === n + "|" + m); if (z) z.firstChild.focus({ preventScroll: true }); });
  }
  function pie() {
    const t = V[v].tabla, larga = t.cols.includes(CM); P.textContent = V[v].codigo; T.innerHTML = md(V[v].texto);
    const x = sel && A.f[A.f.findIndex(f => f[0] === sel[0])][A.cols.indexOf(sel[1])];
    q(".fo-n").textContent = sel ? (larga ? "El " + x + " de " + sel[0] + " en " + sel[1] + ": está en una fila propia." : "El " + x + " de " + sel[0] + " en " + sel[1] + ": está en un cruce, el de su fila y su columna.") : t.f.length + " filas y " + t.cols.length + " columnas. Toca una nota y síguela al cambiar de forma.";
    el.querySelectorAll("[data-v]").forEach((b, i) => b.setAttribute("aria-pressed", i === v));
  }
  function cambia(i) {
    const o = new Map(); E.querySelectorAll("[data-o]").forEach(x => { const r = x.getBoundingClientRect(); if (!o.has(x.dataset.o)) o.set(x.dataset.o, []); o.get(x.dataset.o).push(r); });
    v = i; dibuja(); pie(); if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    E.querySelectorAll("[data-o]").forEach(x => { const a = o.get(x.dataset.o); if (!a || !x.animate) return; const r = x.getBoundingClientRect(), b = a[0], dx = b.left - r.left, dy = b.top - r.top; if (Math.abs(dx) + Math.abs(dy) > 1) x.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 750, easing: "cubic-bezier(.3,.7,.2,1)" }); });
  }
  function mide() { const w = E.clientWidth; if (!w || w === ancho) return; ancho = w; const Z = [P, E, T], h = [0, 0, 0], v0 = v; Z.forEach(x => { x.style.minHeight = "0"; }); V.forEach((_, i) => { v = i; dibuja(); pie(); Z.forEach((x, j) => { h[j] = Math.max(h[j], x.offsetHeight); }); }); v = v0; Z.forEach((x, j) => { x.style.minHeight = h[j] + "px"; }); dibuja(); pie(); }
  el.querySelectorAll("[data-v]").forEach((b, i) => b.onclick = () => { if (i !== v) cambia(i); });
  dibuja(); pie(); const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(E);
  const letras = () => { ancho = 0; mide(); }, F = document.fonts; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
export default { render };
