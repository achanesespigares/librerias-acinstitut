// tabla.mjs · Qué le pasa a una tabla de pandas, escena a escena (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa":"12-agrupar","variantes":[{"nombre","codigo","pide":[…],"escenas":[…]}]}
// «pide» dice qué enseñar y «escenas» lo escribe herramientas/graba.py con pandas (herramientas/tablas.py explica las claves).
// Cada fila se sigue por su etiqueta: si cambia de sitio entre dos escenas, se ve cómo se mueve.
const ESTILOS = `
.tb{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DDF0ED; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.tb *{ box-sizing:border-box; min-width:0; } .tb p{ margin:0; }
.tb-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .tb-tit{ font:700 18px/1.2 var(--titulo); } .tb-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.tb-idea{ color:var(--sub); max-width:72ch; } .tb code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.tb-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.tb-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.tb-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; cursor:pointer; } .tb-b:hover{ background:var(--suave); } .tb-b:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .tb-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .tb-b.mo{ font-family:var(--mono); font-weight:500; } .tb-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .tb-b.prim:hover{ background:var(--oscuro); } .tb-b:disabled{ opacity:.4; cursor:default; } .tb-n{ font:600 13px var(--titulo); color:var(--banda); }
.tb-esc{ display:flex; flex-direction:column; justify-content:center; gap:12px; overflow:clip; } .tb-bs{ display:flex; flex-wrap:wrap; gap:14px 18px; align-items:center; justify-content:center; }
.tb-op{ font:700 24px/1 var(--titulo); color:var(--acento); }
.tb-bl{ display:grid; gap:5px; } .tb-bl > div:first-child{ display:flex; gap:10px; align-items:baseline; flex-wrap:wrap; } .tb-bl b{ font:600 14px var(--mono); overflow-wrap:anywhere; } .tb-bl small{ font:400 13px var(--mono); color:var(--banda); }
.tb table{ border-collapse:separate; border-spacing:0; margin:0; width:auto; font:400 14px/1.2 var(--mono); font-variant-numeric:tabular-nums; } .tb th,.tb td{ border:0; border-bottom:1px solid var(--fila); padding:7px 9px; text-align:left; background:#fff; color:var(--tinta); white-space:nowrap; font-weight:400; } .tb .n{ text-align:right; }
.tb thead th{ font-weight:600; border-bottom:2px solid var(--tinta); vertical-align:bottom; } .tb thead i{ display:block; font:400 12px var(--mono); color:var(--banda); margin-top:3px; } .tb tbody th{ color:var(--acento); font-weight:600; background:var(--suave); }
.tb .on{ background:#F6E4E9; } .tb .ok{ background:var(--verdes); color:#084f48; font-weight:600; } .tb .fu{ background:var(--acento); color:#fff; font-weight:600; } .tb .ap td,.tb .ap th{ opacity:.36; } .tb thead .on{ background:#F6E4E9; } .tb .et{ background:var(--acento) !important; color:#fff !important; } .tb .na{ font-style:italic; color:var(--banda); } .tb .fu.na{ color:#fff; }
.tb-tx{ margin:0; font:400 14px/1.65 var(--mono); background:var(--fondo); color:var(--tinta); border-radius:8px; padding:10px 14px; white-space:pre-wrap; overflow-wrap:anywhere; } .tb-tx mark{ background:var(--acento); color:#fff; border-radius:3px; padding:0 2px; }
.tb-val{ font:600 20px/1.2 var(--mono); background:var(--verdes); border:1px solid var(--verde); color:#084f48; border-radius:8px; padding:11px 16px; justify-self:start; }
.tb-err{ background:#F6E4E9; border-radius:8px; padding:10px 13px; font:500 13.5px/1.55 var(--mono); color:var(--oscuro); overflow-wrap:anywhere; }
.tb-narr{ padding:10px 12px; background:var(--suave); }
@container (max-width:560px){ .tb-bs{ flex-direction:column; gap:10px; } .tb table{ font-size:13px; } .tb th,.tb td{ padding:6px 5px; } .tb thead i{ font-size:11px; } .tb table.an{ font-size:11.5px; } .tb .an th,.tb .an td{ padding:7px 3px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
function bloque(b) {
  let h = '<div class="tb-bl"><div>' + (b.n ? "<b>" + esc(b.n) + "</b>" : "") + (b.s ? "<small>" + esc(b.s) + "</small>" : "") + "</div>";
  if (b.k === "texto") return h + '<pre class="tb-tx">' + b.l.map(l => b.m ? esc(l).split(esc(b.m)).join("<mark>" + esc(b.m) + "</mark>") : esc(l)).join("\n") + "</pre></div>";
  if (b.k === "valor") return h + '<div class="tb-val">' + esc(b.v) + "</div></div>";
  const F = new Set(b.filas || []), A = new Set(b.apaga || []), C = new Set(b.rc || []), Z = new Set((b.cel || []).map(x => x.join())), c = b.c || "on", et = b.ind ? "et" : "";
  h += '<table' + (b.cols.length > 5 ? ' class="an"' : "") + '><thead><tr><th class="' + et + '">' + esc(b.ix || "") + "</th>" + b.cols.map((x, j) => '<th class="' + (b.num[j] ? "n " : "") + (C.has(j) ? c : "") + '">' + esc(x) + (b.dt ? "<i>" + esc(b.dt[j]) + "</i>" : "") + "</th>").join("") + "</tr></thead><tbody>";
  b.f.forEach((f, i) => { h += '<tr data-k="' + esc(f[0]) + '"' + (A.has(i) ? ' class="ap"' : "") + '><th scope="row" class="' + et + '">' + esc(f[0]) + "</th>" + f.slice(1).map((x, j) => '<td class="' + (b.num[j] ? "n " : "") + (x === "NaN" ? "na " : "") + (Z.has(i + "," + j) ? "fu" : F.has(i) || C.has(j) ? c : "") + '">' + esc(x) + "</td>").join("") + "</tr>"; });
  return h + "</tbody></table></div>";
}
const escena = s => '<div class="tb-bs">' + s.b.map(p => typeof p === "string" ? '<div class="tb-op">' + esc(p) + "</div>" : bloque(p)).join("") + "</div>" + (s.aviso ? '<div class="tb-err">' + esc(s.aviso) + "</div>" : "") + (s.error ? '<div class="tb-err">' + esc(s.error) + "</div>" : "");
function render({ model, el }) {
  const V = model.get("variantes") || []; let v = 0, k = 0, ancho = 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="tb"><div class="tb-cab"><span class="tb-tit"></span><span class="tb-etq"></span></div><p class="tb-idea"></p>' +
    (V.length > 1 ? '<div class="tb-fil" role="group" aria-label="Qué código">' + V.map((x, i) => '<button type="button" class="tb-b' + (x.nombre ? "" : " mo") + '" data-v="' + i + '">' + esc(x.nombre || x.codigo) + "</button>").join("") + "</div>" : "") +
    '<pre class="tb-cod"></pre><div class="tb-esc"></div><p class="tb-narr" aria-live="polite"></p><div class="tb-fil"><button type="button" class="tb-b" data-a aria-label="Paso anterior">◀</button><button type="button" class="tb-b prim" data-s>Paso ▶</button><span class="tb-n"></span></div></div>';
  const q = s => el.querySelector(s), E = q(".tb-esc"), P = q(".tb-cod"), N = q(".tb-narr");
  q(".tb-tit").textContent = model.get("titulo") || ""; q(".tb-etq").textContent = model.get("etiqueta") || ""; q(".tb-idea").innerHTML = md(model.get("idea") || "");
  const sitios = () => { const t = E.querySelector("table"), m = new Map(); if (t) t.querySelectorAll("tr[data-k]").forEach(r => m.set(r.dataset.k, r.getBoundingClientRect().top - t.getBoundingClientRect().top)); return m; };
  function pinta(mueve) {
    const S = V[v].escenas, s = S[k], antes = mueve ? sitios() : null;
    E.innerHTML = escena(s);
    const ya = antes ? sitios() : null;      // solo se mueven si son las mismas filas
    if (antes && antes.size && antes.size === ya.size && [...antes.keys()].every(c => ya.has(c)) && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
      E.querySelector("table").querySelectorAll("tr[data-k]").forEach(r => { const d = antes.get(r.dataset.k) - ya.get(r.dataset.k); if (Math.abs(d) > 1 && r.animate) r.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: 650, easing: "cubic-bezier(.3,.7,.2,1)" }); });
    }
    P.textContent = V[v].codigo; N.innerHTML = md(s.t); q(".tb-n").textContent = "Paso " + (k + 1) + " de " + S.length;
    q("[data-a]").disabled = k === 0; q("[data-s]").textContent = k < S.length - 1 ? "Paso ▶" : "Otra vez ↺";
    el.querySelectorAll("[data-v]").forEach((b, i) => b.setAttribute("aria-pressed", i === v));
  }
  function mide() {
    const w = E.clientWidth; if (!w || w === ancho) return; ancho = w; const T = [E, P, N], h = [0, 0, 0]; T.forEach(x => { x.style.minHeight = "0"; });
    V.forEach(x => { P.textContent = x.codigo; x.escenas.forEach(s => { E.innerHTML = escena(s); N.innerHTML = md(s.t); T.forEach((y, i) => { h[i] = Math.max(h[i], y.offsetHeight); }); }); });
    T.forEach((x, i) => { x.style.minHeight = h[i] + "px"; }); pinta();
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { v = +b.dataset.v; k = 0; pinta(); });
  q("[data-a]").onclick = () => { k--; pinta(true); if (!k) q("[data-s]").focus({ preventScroll: true }); }; q("[data-s]").onclick = () => { k = (k + 1) % V[v].escenas.length; pinta(true); };
  pinta(); const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(E);
  const letras = () => { ancho = 0; mide(); }, F = document.fonts; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
export default { render };
