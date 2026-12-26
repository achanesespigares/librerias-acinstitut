// cadena.mjs · El informe, paso a paso: qué entra y qué sale de cada función (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","casos":[{"nombre","carpeta","revisa":true,"textos":[seis]}]}
// Lo que sale de cada paso lo escribe herramientas/graba.py, ejecutando el programa de verdad (herramientas/proyectos.py).
const ESTILOS = `
.ca{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ca *{ box-sizing:border-box; min-width:0; } .ca p{ margin:0; }
.ca-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ca-tit{ font:700 18px/1.2 var(--titulo); } .ca-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ca-idea{ color:var(--sub); max-width:72ch; } .ca code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ca-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.ca-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ca-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .ca-b:hover{ background:var(--suave); } .ca-b:focus-visible,.ca input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .ca-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ca-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ca-b.prim:hover{ background:var(--oscuro); } .ca-b:disabled{ opacity:.4; cursor:default; } .ca-n{ font:600 13px var(--titulo); color:var(--banda); }
.ca-narr{ padding:10px 12px; background:var(--suave); } .ca svg{ display:block; width:100%; height:auto; margin:0 auto; }
.ca-pa{ list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(6,1fr); gap:8px; } .ca-pa li{ margin:0; } .ca-p{ width:100%; min-height:58px; border:1.5px solid var(--tinta); border-radius:8px; background:#fff; color:var(--tinta); font:600 13.5px/1.2 var(--titulo); padding:6px 4px; cursor:pointer; display:grid; gap:3px; justify-items:center; align-content:center; } .ca-p i{ font:700 14px/1 var(--mono); font-style:normal; color:#1B6E3C; } .ca-p.no i{ color:#B3261E; } .ca-p.nada{ border-style:dashed; border-color:#999; color:#666; } .ca-p.nada i{ color:#666; }
.ca-p:hover{ background:var(--suave); } .ca-p[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ca-p[aria-pressed=true] i{ color:#fff; } .ca-p:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ca-sa{ border:1px solid var(--fila); border-radius:8px; padding:12px; display:grid; gap:12px; align-content:start; } .ca-tr{ display:grid; grid-template-columns:repeat(3,1fr); gap:12px; align-items:start; } .ca-tr pre{ margin:4px 0 0; font:400 12.5px/1.55 var(--mono); background:var(--fondo); color:var(--tinta); padding:8px 10px; border-radius:6px; overflow-x:auto; } .ca-h{ font:600 13px var(--titulo); color:var(--acento); }
.ca-sc{ overflow-x:auto; } .ca table{ display:table; width:auto; border-collapse:collapse; margin:0; font:400 14px/1.35 var(--texto); font-variant-numeric:tabular-nums; } .ca th,.ca td{ text-align:left; padding:5px 14px 5px 0; border:0; border-bottom:1px solid var(--fila); background:none; color:var(--tinta); white-space:nowrap; } .ca th{ font-weight:700; } .ca .n{ text-align:right; padding:5px 12px; } .ca td.mal{ background:#FBE3E0; font-weight:700; } .ca td.mal small{ display:block; font:400 12px var(--texto); } .ca img{ display:block; max-width:100%; height:auto; margin:0 auto; background:#fff; } .ca-li{ margin:0; padding-left:1.2em; } .ca-li li{ margin:.3em 0; }
.ca-ho{ display:flex; flex-wrap:wrap; gap:14px 30px; align-items:flex-start; } @container (max-width:560px){ .ca th,.ca td{ padding-right:9px; } .ca .n{ padding:5px 5px; } .ca-pa{ grid-template-columns:repeat(3,1fr); } .ca-tr{ grid-template-columns:1fr; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="ca"><div class="ca-cab"><span class="ca-tit">' + esc(m.get("titulo") || "") + '</span><span class="ca-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="ca-idea">' + md(m.get("idea") || "") + "</p>";
// Reserva en cada caja el alto del caso más grande, para que nada salte al cambiar.
function reserva(cajas, casos, pon, vuelve) {
  let ancho = 0; const mide = () => { const w = cajas[0].clientWidth; if (!w || w === ancho) return; ancho = w; const h = cajas.map(() => 0); cajas.forEach(c => { c.style.minHeight = "0"; });
    casos.forEach(k => { pon(k); cajas.forEach((c, i) => { h[i] = Math.max(h[i], c.offsetHeight); }); }); cajas.forEach((c, i) => { c.style.minHeight = h[i] + "px"; }); vuelve(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(cajas[0]); const F = document.fonts, letras = () => { ancho = 0; mide(); }; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
const PASOS = ["Archivos", "Leer", "Revisar", "Calcular", "Dibujar", "Escribir"];
const tabla = (cab, filas, num) => '<div class="ca-sc"><table><thead><tr>' + cab.map((c, i) => '<th class="' + (num(i) ? "n" : "") + '">' + esc(c) + "</th>").join("") + "</tr></thead><tbody>" + filas.map(f => "<tr>" + f.map((v, i) => typeof v === "string" ? '<td class="' + (num(i) ? "n" : "") + '">' + esc(v) + "</td>" : '<td class="n mal">' + esc(v[0]) + (v[1] ? "<small>era " + esc(v[1]) + "</small>" : "<small>sobra</small>") + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
function render({ model, el }) {
  const E = model.get("casos"); let c = 0, p = 0;
  el.innerHTML = cabeza(model) + '<div class="ca-fil" role="group" aria-label="Qué carpeta">' + E.map((x, i) => '<button type="button" class="ca-b" data-v="' + i + '">' + esc(x.nombre) + '</button>').join("") + '</div><ol class="ca-pa" aria-label="Los pasos">' + PASOS.map((n, i) => '<li><button type="button" class="ca-p" data-p="' + i + '"><span>' + n + "</span><i></i></button></li>").join("") + '</ol><pre class="ca-cod"></pre><p class="ca-narr" aria-live="polite"></p><div class="ca-sa"></div></div>';
  const q = s => el.querySelector(s), C = q(".ca-cod"), S = q(".ca-sa"), T = q(".ca-narr");
  const LL = x => ["for archivo in sorted(Path('" + x.carpeta + "').glob('*.csv')):", "notas = junta('" + x.carpeta + "')", x.revisa ? "pegas = revisa(notas)" : "# pegas = revisa(notas)", "medias = resume(notas)", "dibuja(medias, 'medias.png')", "escribe(medias, notas, 'medias.png', 'informe-" + x.carpeta + ".xlsx')"];
  function sale(x, i) {
    if (i === 0) return '<div class="ca-tr">' + x.archivos.map(([n, t]) => '<div><span class="ca-h">' + esc(n) + "</span><pre>" + esc(t) + "</pre></div>").join("") + "</div>";
    if (i === 1) { const t = x.notas; return tabla(t.columnas, t.filas.map(f => f.slice(1)), k => t.num[k]) + "<p>Las " + t.filas.length + " primeras, de " + t.total + ".</p>"; }
    if (i === 2) return !x.revisa ? "<p>Nadie ha mirado.</p>" : x.pegas.length ? '<ul class="ca-li">' + x.pegas.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>" : "<p><code>[]</code> La lista está vacía. Adelante.</p>";
    if (x.para) return "<p>No ha llegado hasta aquí.</p>";
    if (i === 3) { const t = x.medias; return tabla(t.indice.concat(t.columnas), t.filas.map(f => f.map((v, k) => { const m = k && x.bien.find(b => b[0] === f[0] && b[1] === t.columnas[k - 1]); return m ? [v, m[2]] : v; })), k => k > 0); }
    if (i === 4) return '<img alt="' + esc(x.figura.alt) + '" width="' + x.figura.w + '" height="' + x.figura.h + '" src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(x.figura.svg) + '">';
    return '<div class="ca-ho">' + x.hojas.map(([n, f]) => '<div><span class="ca-h">Hoja «' + esc(n) + "»" + (n === "resumen" ? ", con el gráfico debajo" : "") + "</span>" + tabla(f[0], f.slice(1), k => n === "resumen" ? k > 0 : f[0][k] === "nota") + "</div>").join("") + "</div>";
  }
  const estado = (x, i) => i === 2 ? (!x.revisa ? ["nada", "–", "sin hacer"] : x.pegas.length ? ["no", "✕", "se para"] : ["", "✓", "bien"]) : i > 2 && x.para ? ["nada", "–", "no llega"] : ["", "✓", "hecho"];
  function pon([i, j]) {
    const x = E[i]; C.textContent = LL(x)[j]; S.innerHTML = sale(x, j); T.innerHTML = md(x.para && j > 2 ? "El programa se ha parado en la revisión, y **no hay informe**. Es lo que queremos." : x.textos[j]);
    el.querySelectorAll("[data-v]").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    el.querySelectorAll("[data-p]").forEach((b, k) => { const [cl, s, d] = estado(x, k); b.className = "ca-p " + cl; b.querySelector("i").textContent = s; b.setAttribute("aria-pressed", k === j); b.setAttribute("aria-label", PASOS[k] + ": " + d); });
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { c = +b.dataset.v; pon([c, p]); }); el.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { p = +b.dataset.p; pon([c, p]); }); pon([0, 0]);
  return reserva([C, T, S], E.flatMap((_, i) => PASOS.map((_, j) => [i, j])), pon, () => pon([c, p]));
}
export default { render };
