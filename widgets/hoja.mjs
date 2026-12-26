// hoja.mjs · Una hoja de Excel que mejora paso a paso (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","pasos":[{"nombre","codigo","t"}]}
// «columnas» y «filas» se leen del archivo que escribe openpyxl en cada paso (herramientas/graba.py, herramientas/fuera.py).
const ESTILOS = `
.ho{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ho *{ box-sizing:border-box; min-width:0; } .ho p{ margin:0; }
.ho-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ho-tit{ font:700 18px/1.2 var(--titulo); } .ho-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ho-idea{ color:var(--sub); max-width:72ch; } .ho code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ho-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.ho-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ho-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .ho-b:hover{ background:var(--suave); } .ho-b:focus-visible,.ho input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .ho-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ho-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ho-b.prim:hover{ background:var(--oscuro); } .ho-b:disabled{ opacity:.4; cursor:default; } .ho-n{ font:600 13px var(--titulo); color:var(--banda); }
.ho-narr{ padding:10px 12px; background:var(--suave); } .ho svg{ display:block; width:100%; height:auto; margin:0 auto; }
.ho-ex{ overflow-x:auto; border:1px solid #bbb; } .ho table{ border-collapse:collapse; table-layout:fixed; margin:0; display:table; width:auto; background:#fff; font:400 14px/1.2 "Carlito",Calibri,var(--texto); } .ho th{ background:#ECECEC; color:#444; font:400 12.5px var(--texto); border:1px solid #c8c8c8; padding:4px 0; text-align:center; } .ho td{ border:1px solid #dcdcdc; padding:0 4px; height:25px; white-space:nowrap; overflow:hidden; color:#111; background:#fff; } .ho td.d{ text-align:right; } .ho td.f{ outline:2px solid #1B6E3C; outline-offset:-2px; } .ho .fija td{ border-bottom:2px solid #666; }
.ho-cod{ font-size:13.5px; } @container (max-width:560px){ .ho .ho-n{ flex-basis:100%; } .ho button{ padding-inline:11px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="ho"><div class="ho-cab"><span class="ho-tit">' + esc(m.get("titulo") || "") + '</span><span class="ho-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="ho-idea">' + md(m.get("idea") || "") + "</p>";
// Reserva en cada caja el alto del caso más grande, para que nada salte al cambiar.
function reserva(cajas, casos, pon, vuelve) {
  let ancho = 0; const mide = () => { const w = cajas[0].clientWidth; if (!w || w === ancho) return; ancho = w; const h = cajas.map(() => 0); cajas.forEach(c => { c.style.minHeight = "0"; });
    casos.forEach(k => { pon(k); cajas.forEach((c, i) => { h[i] = Math.max(h[i], c.offsetHeight); }); }); cajas.forEach((c, i) => { c.style.minHeight = h[i] + "px"; }); vuelve(); };
  const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(cajas[0]); const F = document.fonts, letras = () => { ancho = 0; mide(); }; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
const px = w => Math.round(w * 7.4 + 5);
function render({ model, el }) {
  const E = model.get("pasos"); let k = 0, dentro = false;
  el.innerHTML = cabeza(model) + '<pre class="ho-cod"></pre><div class="ho-ex" tabindex="0" role="region" aria-label="La hoja"></div><p class="ho-narr" aria-live="polite"></p><div class="ho-fil"><button type="button" class="ho-b" data-a aria-label="Paso anterior">◀</button><button type="button" class="ho-b prim" data-s>Paso ▶</button><button type="button" class="ho-b" data-d aria-pressed="false">Ver lo que guarda</button><span class="ho-n"></span></div></div>';
  const q = s => el.querySelector(s), C = q(".ho-cod"), X = q(".ho-ex"), N = q(".ho-narr");
  function pon(i) {
    const p = E[i]; C.textContent = p.codigo; N.innerHTML = md(p.t); X.innerHTML = '<table style="width:' + (34 + p.columnas.reduce((a, w) => a + px(w), 0)) + 'px"><colgroup><col style="width:34px">' + p.columnas.map(w => '<col style="width:' + px(w) + 'px">').join("") + "</colgroup><thead><tr><th></th>" + ["A", "B", "C", "D"].map(l => "<th>" + l + "</th>").join("") + "</tr></thead><tbody>" +
      p.filas.map((f, r) => '<tr class="' + (p.fija && !r ? "fija" : "") + '"><th>' + (r + 1) + "</th>" + f.map(c => '<td class="' + (c.d ? "d " : "") + (c.f ? "f" : "") + '" style="' + (c.b ? "font-weight:700;" : "") + (c.fondo ? "background:" + c.fondo + ";color:" + c.tinta + ";" : "") + (c.rojo ? "background:#F4CCCC;" : "") + '">' + esc(dentro ? c.v : c.e) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
    q(".ho-n").textContent = "Paso " + (i + 1) + " de " + E.length; q("[data-a]").disabled = !i; q("[data-s]").textContent = i < E.length - 1 ? "Paso ▶" : "Otra vez ↺";
  }
  q("[data-s]").onclick = () => { k = (k + 1) % E.length; pon(k); }; q("[data-a]").onclick = () => { k--; pon(k); if (!k) q("[data-s]").focus({ preventScroll: true }); }; q("[data-d]").onclick = e => { dentro = !dentro; e.target.setAttribute("aria-pressed", dentro); pon(k); }; pon(0);
  return reserva([C, X, N], E.map((_, i) => i), pon, () => pon(k));
}
export default { render };
