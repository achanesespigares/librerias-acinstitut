// pendulo.mjs · Un péndulo y tu cronómetro: mide una oscilación, y después diez (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","largos":[25,50,100],"g":9.8}
// Aquí no hay nada grabado: los tiempos son los de quien pulsa. T = 2π·√(L/g), con el largo hasta el centro de la bola.
const ESTILOS = `
.pe{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pe *{ box-sizing:border-box; min-width:0; } .pe p{ margin:0; }
.pe-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pe-tit{ font:700 18px/1.2 var(--titulo); } .pe-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pe-idea{ color:var(--sub); max-width:72ch; } .pe code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.pe-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.pe-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.pe-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .pe-b:hover{ background:var(--suave); } .pe-b:focus-visible,.pe input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .pe-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pe-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .pe-b.prim:hover{ background:var(--oscuro); } .pe-b:disabled{ opacity:.4; cursor:default; } .pe-n{ font:600 13px var(--titulo); color:var(--banda); }
.pe-narr{ padding:10px 12px; background:var(--suave); } .pe svg{ display:block; width:100%; height:auto; margin:0 auto; }
.pe-dos{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.1fr); gap:16px; align-items:center; } .pe svg{ max-width:320px; background:var(--fondo); border-radius:8px; } .pe-re{ display:grid; gap:10px; } .pe-cu{ font:700 34px/1 var(--mono); font-variant-numeric:tabular-nums; } .pe-cu small{ font:600 15px var(--titulo); }
.pe table{ display:table; width:100%; border-collapse:collapse; margin:0; font:400 15px/1.35 var(--texto); font-variant-numeric:tabular-nums; } .pe th,.pe td{ text-align:right; padding:7px 6px; border:0; border-bottom:1px solid var(--fila); background:none; color:var(--tinta); } .pe th:first-child{ text-align:left; } .pe td:last-child{ font-weight:700; color:var(--acento); } .pe .gr{ min-width:9.5em; }
.pe-narr{ min-height:4.7em; } @container (max-width:560px){ .pe-dos{ grid-template-columns:1fr; } .pe svg{ max-width:260px; } .pe-narr{ min-height:9.4em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="pe"><div class="pe-cab"><span class="pe-tit">' + esc(m.get("titulo") || "") + '</span><span class="pe-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="pe-idea">' + md(m.get("idea") || "") + "</p>";
const N = (x, d) => x.toFixed(d);
function render({ model, el }) {
  const LL = model.get("largos"), G = model.get("g"); let l = 0, n = 1, fase = 0, t0 = 0, t1 = 0, vivo = 0, R = {}, dicho = "";
  const nom = c => c === 100 ? "1 m" : c + " cm", P = () => 2 * Math.PI * Math.sqrt(LL[l] / 100 / G);
  el.innerHTML = cabeza(model) + '<div class="pe-fil" role="group" aria-label="Largo del hilo"><span class="pe-n">Largo</span>' + LL.map((c, i) => '<button type="button" class="pe-b" data-l="' + i + '">' + nom(c) + "</button>").join("") + '</div><div class="pe-fil" role="group" aria-label="Cuántas oscilaciones mides"><span class="pe-n">Mide</span>' + [1, 10].map(k => '<button type="button" class="pe-b" data-n="' + k + '">' + k + (k === 1 ? " oscilación" : " oscilaciones") + "</button>").join("") +
    '</div><div class="pe-dos"><svg viewBox="0 0 320 260" role="img" aria-label="Un péndulo"><line x1="110" y1="14" x2="210" y2="14" stroke="#111" stroke-width="4"/><line class="ra" x1="160" x2="160" y1="16" y2="250" stroke="#bbb" stroke-dasharray="4 5"/><g><line class="hi" x1="160" y1="14" x2="160" stroke="#111" stroke-width="2"/><circle cx="160" r="11" fill="#7A1F36"/></g></svg><div class="pe-re"><div class="pe-cu"></div><div class="pe-fil"><button type="button" class="pe-b prim gr" data-x></button></div><table><thead><tr><th>Has medido</th><th>Tiempo</th><th>Cada una</th><th>g</th></tr></thead><tbody></tbody></table></div></div><p class="pe-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), B = q("g"), M = q("[data-x]");
  function gira(ms) { B.setAttribute("transform", "rotate(" + (13 * Math.cos(2 * Math.PI * (ms - t0) / 1000 / P())).toFixed(3) + " 160 14)"); if (fase === 2) cuenta(ms); vivo = requestAnimationFrame(gira); }
  function cuenta(ms) { const s = (ms - t1) / 1000; q(".pe-cu").innerHTML = N(s, 2) + " s <small>van " + Math.floor(s / P()) + " de " + n + "</small>"; }
  function para() { cancelAnimationFrame(vivo); vivo = 0; }
  function pinta() {
    const y = 14 + LL[l] / 100 * 215; q(".hi").setAttribute("y2", y); q("circle").setAttribute("cy", y);
    if (fase === 0) { para(); B.setAttribute("transform", "rotate(13 160 14)"); } if (fase !== 2 && fase !== 3) q(".pe-cu").innerHTML = "0.00 s <small>van 0 de " + n + "</small>";
    M.textContent = ["Soltar la bola", "Empezar a contar", "¡Parar!", "Medir otra vez"][fase];
    q("tbody").innerHTML = [1, 10].map(k => { const r = R[l + "-" + k]; return "<tr><th>" + k + "</th><td>" + (r ? N(r, 2) + " s" : "–") + "</td><td>" + (r ? N(r / k, 3) + " s" : "–") + "</td><td>" + (r ? N(4 * Math.PI ** 2 * LL[l] / 100 / (r / k) ** 2, 2) : "–") + "</td></tr>"; }).join("");
    q(".pe-narr").innerHTML = md(fase === 0 ? "Suelta la bola. Después pulsa cuando pase por un extremo, cuenta y vuelve a pulsar." : fase === 1 ? "Ya se mueve. Pulsa cuando la bola esté **en un extremo**, el que quieras." : fase === 2 ? "Una oscilación es ir **y volver**. Pulsa cuando el contador llegue a **" + n + "**." : dicho);
    el.querySelectorAll("[data-l]").forEach((b, i) => { b.setAttribute("aria-pressed", i === l); }); el.querySelectorAll("[data-n]").forEach(b => { b.setAttribute("aria-pressed", +b.dataset.n === n); });
  }
  function fin(ms) {
    const s = (ms - t1) / 1000, T = P(), van = Math.round(s / T); cuenta(ms); R[l + "-" + n] = s; const g = 4 * Math.PI ** 2 * LL[l] / 100 / (s / n) ** 2, mal = Math.abs(g / G - 1) * 100, otro = R[l + "-" + (11 - n)];
    dicho = van !== n ? "Has parado cuando iban **" + van + "**, y la cuenta reparte entre " + n + ". Sale **g = " + N(g, 2) + "**. Contar mal una oscilación pasa más de lo que parece." : "Te has ido **" + N(Math.abs(s - n * T), 2) + " s**. Repartido entre " + n + (n === 1 ? ", se queda igual" : " es muy poco") + ": g sale con un fallo del **" + N(mal, mal < 10 ? 1 : 0) + " %**." + (otro ? (n === 10 ? " Compara con lo que te dio una sola." : " Compara con lo que te dieron diez.") : n === 1 ? " Ahora mide 10." : " Ahora mide solo 1.");
  }
  const suelta = () => { t0 = performance.now(); para(); vivo = requestAnimationFrame(gira); };
  M.onclick = () => { const ms = performance.now(); if (fase === 0) { fase = 1; suelta(); } else if (fase === 1) { t1 = ms; fase = 2; } else if (fase === 2) { fase = 3; fin(ms); } else fase = 1; pinta(); };
  el.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { l = +b.dataset.l; fase = 0; pinta(); }); el.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { n = +b.dataset.n; if (fase > 1) fase = 1; pinta(); }); pinta();
  return para;
}
export default { render };
