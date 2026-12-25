// calendario.mjs · Las mismas fechas, repartidas por mes, por semana o por día (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","desde":"2026-02-23","semanas":7,"variantes":[{"nombre","codigo","cae","texto","nombres"}]}
// «dias», «sal» (lo que da pandas) y «en» (en qué montón cae cada fecha) los escribe herramientas/graba.py.
const ESTILOS = `
.ca2{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DDF0ED; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ca2 *{ box-sizing:border-box; min-width:0; } .ca2 p{ margin:0; }
.ca2-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ca2-tit{ font:700 18px/1.2 var(--titulo); } .ca2-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ca2-idea{ color:var(--sub); max-width:72ch; } .ca2 code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ca2-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.ca2-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ca2-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; cursor:pointer; } .ca2-b:hover{ background:var(--suave); } .ca2-b:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .ca2-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ca2-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ca2-b.prim:hover{ background:var(--oscuro); } .ca2-b:disabled{ opacity:.4; cursor:default; } .ca2-n{ font:600 13px var(--titulo); color:var(--banda); }
.ca2-narr{ padding:10px 12px; background:var(--suave); }
.ca2 table{ border-collapse:separate; border-spacing:0; margin:0; width:auto; font:400 14px/1.2 var(--mono); font-variant-numeric:tabular-nums; } .ca2 th,.ca2 td{ border:0; border-bottom:1px solid var(--fila); padding:8px 10px; text-align:left; background:#fff; color:var(--tinta); white-space:nowrap; font-weight:400; } .ca2 thead th{ font-weight:600; border-bottom:2px solid var(--tinta); } .ca2 .n{ text-align:right; } .ca2 .na{ font-style:italic; color:var(--banda); }
.ca2-dos{ display:grid; grid-template-columns:minmax(0,1.35fr) minmax(0,1fr); gap:22px; align-items:start; }
.ca2-g{ display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:3px; font:400 13px/1 var(--mono); } .ca2-g b{ font:600 12px var(--titulo); text-align:center; color:var(--banda); padding-bottom:3px; } .ca2-g span{ min-height:38px; border-radius:5px; display:grid; place-items:center; align-content:center; gap:2px; background:var(--c); color:#444; border:1px solid transparent; } .ca2-g .cl{ background:var(--acento); color:#fff; font-weight:600; } .ca2-g .cl small{ font:600 11px var(--mono); } .ca2-g .ap{ opacity:.28; } .ca2-g small{ font:400 10.5px var(--mono); }
.ca2-li{ display:grid; gap:4px; } .ca2-li button{ display:grid; grid-template-columns:minmax(0,1fr) auto; gap:8px; align-items:center; font:400 14px/1.2 var(--mono); text-align:left; min-height:36px; padding:0 10px; border:1px solid transparent; border-radius:6px; background:var(--c); color:var(--tinta); cursor:pointer; } .ca2-li button b{ font-weight:600; } .ca2-li button[aria-pressed=true]{ border-color:var(--tinta); box-shadow:0 0 0 1px var(--tinta); } .ca2-li button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
@container (max-width:560px){ .ca2-dos{ grid-template-columns:minmax(0,1fr); gap:14px; } }
`;
const C = ["#F6E4E9", "#DDF0ED", "#ECE9F7", "#FBEFD9", "#E3EEF8", "#EDEDED", "#E9F3DC"];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
function render({ model, el }) {
  const V = model.get("variantes"), S = model.get("semanas"), D = new Map(model.get("dias").map((d, i) => [d[0], [d[1], i]])), dia = i => { const d = new Date(model.get("desde") + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + i); return d.toISOString().slice(0, 10); };
  const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]; let v = 0, sel = -1, ancho = 0;
  // en qué montón cae un día cualquiera, para pintar el fondo; las clases usan lo que dice pandas
  const cae = (f, i) => { const x = V[v].sal; if (V[v].por === "mes") return x.findIndex(y => y[0].slice(0, 7) === f.slice(0, 7)); if (V[v].por === "semana") return Math.floor(i / 7); return x.findIndex(y => +y[0] === i % 7); };
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ca2"><div class="ca2-cab"><span class="ca2-tit">' + esc(model.get("titulo") || "") + '</span><span class="ca2-etq">' + esc(model.get("etiqueta") || "") + '</span></div><p class="ca2-idea">' + md(model.get("idea") || "") + "</p>" +
    '<div class="ca2-fil" role="group" aria-label="Cómo repartir">' + V.map((x, i) => '<button type="button" class="ca2-b" data-v="' + i + '">' + esc(x.nombre) + "</button>").join("") + '</div><pre class="ca2-cod"></pre><div class="ca2-dos"><div class="ca2-g"></div><div class="ca2-li"></div></div><p class="ca2-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), G = q(".ca2-g"), L = q(".ca2-li"), P = q(".ca2-cod"), T = q(".ca2-narr");
  function pinta() {
    const x = V[v]; P.textContent = x.codigo; T.innerHTML = md(x.texto);
    G.innerHTML = ["L", "M", "X", "J", "V", "S", "D"].map(y => "<b>" + y + "</b>").join("") + [...Array(S * 7).keys()].map(i => { const f = dia(i), c = D.get(f), k = c ? x.en[c[1]] : cae(f, i), n = +f.slice(8); return '<span style="--c:' + (k < 0 ? "#fff" : C[k % 7]) + '" class="' + (c ? "cl " : "") + (sel >= 0 && k !== sel ? "ap" : "") + '" title="' + f + '">' + (n === 1 || !i ? "<small>" + MES[+f.slice(5, 7) - 1] + "</small>" : "") + n + (c ? "<small>" + c[0] + " h</small>" : "") + "</span>"; }).join("");
    L.innerHTML = x.sal.map((y, i) => '<button type="button" data-k="' + i + '" style="--c:' + C[i % 7] + '" aria-pressed="' + (i === sel) + '"><span>' + esc(x.nombres ? x.nombres[+y[0]] : y[0]) + "</span><b>" + y[1] + "</b></button>").join("");
    L.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const i = +b.dataset.k; sel = sel === i ? -1 : i; pinta(); L.querySelector('[data-k="' + i + '"]').focus({ preventScroll: true }); });
    el.querySelectorAll("[data-v]").forEach((b, i) => b.setAttribute("aria-pressed", i === v));
  }
  function mide() { const w = L.clientWidth; if (!w || w === ancho) return; ancho = w; const Z = [P, L, T], h = [0, 0, 0], v0 = v; Z.forEach(x => { x.style.minHeight = "0"; }); V.forEach((_, i) => { v = i; pinta(); Z.forEach((x, j) => { h[j] = Math.max(h[j], [...x.children].length && x === L ? x.lastElementChild.getBoundingClientRect().bottom - x.getBoundingClientRect().top : x.offsetHeight); }); }); v = v0; Z.forEach((x, j) => { x.style.minHeight = Math.ceil(h[j]) + "px"; }); L.style.alignContent = "start"; pinta(); }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { v = +b.dataset.v; sel = -1; pinta(); });
  pinta(); const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(L);
  const letras = () => { ancho = 0; mide(); }, F = document.fonts; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
export default { render };
