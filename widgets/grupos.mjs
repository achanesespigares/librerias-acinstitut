// grupos.mjs · Partir, calcular y juntar, fila a fila (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","variantes":[{"nombre","codigo","op":{"tipo":"cuenta|reparte|elige","por":[…],"columna","cuentas":[…],"dropna"},"pasos":[4 textos],"visto":{…}}]}
// «visto» lo escribe herramientas/graba.py: los montones, las cuentas y el resultado salen de ejecutar el código con pandas.
const ESTILOS = `
.gr{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; overflow:clip; }
.gr *{ box-sizing:border-box; min-width:0; } .gr p{ margin:0; }
.gr-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .gr-tit{ font:700 18px/1.2 var(--titulo); } .gr-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.gr-idea{ color:var(--sub); max-width:72ch; } .gr code{ font:500 13.5px var(--mono); background:var(--fondo); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.gr pre{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; } .gr mark{ background:var(--acento); color:#fff; border-radius:4px; padding:2px 4px; }
.gr-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.gr-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:44px; cursor:pointer; } .gr-b:hover{ background:var(--suave); } .gr button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.gr-b[aria-pressed=true],.gr-b[aria-current=step]{ background:var(--tinta); color:#fff; } .gr-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; min-width:118px; } .gr-b.prim:hover{ background:var(--oscuro); }
.gr-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .gr-narr{ min-height:7.8em; } .gr-pas{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); } .gr-pas .prim{ grid-column:1/-1; } }
.gr-t{ font-variant-numeric:tabular-nums; } .gr-r{ display:grid; gap:0 12px; padding:6px 10px; border-bottom:1px solid var(--fila); align-items:center; background:#fff; } .gr-r > .n{ text-align:right; } .gr-r.h{ font-weight:700; } .gr-r .k{ font-weight:700; } .gr-r .na{ color:var(--banda); font-style:italic; } .gr-r > span{ overflow-wrap:anywhere; }
.gr-r .mira{ color:var(--acento); text-decoration:underline; text-decoration-thickness:2px; text-underline-offset:4px; }
.gr-gs{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr)); gap:14px; align-items:start; }
.gr-g{ border:2px solid var(--c); border-radius:9px; overflow:hidden; background:#fff; } .gr-g > b{ display:flex; justify-content:space-between; gap:10px; background:var(--c); color:#fff; padding:7px 10px; font:700 15px/1.3 var(--titulo); } .gr-g > b small{ font:600 13px/1.5 var(--titulo); } .gr-g .gr-r{ background:var(--f); border-bottom-color:#fff; }
.gr-g .no > .n{ text-decoration:line-through; } .gr-cu{ padding:9px 10px; display:grid; gap:6px; } .gr-cu p{ display:flex; flex-wrap:wrap; justify-content:space-between; gap:2px 12px; } .gr-cu strong{ font-weight:700; color:var(--c); }
.gr-g.fuera{ border-style:dashed; } .gr-g.va{ opacity:.45; }
.gr-r.c{ background:var(--f); } .gr-r.c .k,.gr-r.c .nu{ color:var(--c); font-weight:700; }
@container (max-width:560px){ .gr-gs{ grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; } .gr-g > b{ flex-wrap:wrap; gap:0 8px; } } @container (max-width:480px){ .gr-r{ font-size:13.5px; padding:6px 5px; gap:0 7px; } }
`;
const COL = [["#7A1F36", "#F6E4E9"], ["#0b6b62", "#DDF0ED"], ["#1F4E8C", "#E1EAF6"], ["#7a5200", "#F7ECD2"], ["#5b3a8c", "#ECE5F6"], ["#3d5a1f", "#E6EFDB"]], GRIS = ["#5F5F5F", "#F4F4F4"];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cel = x => x === "NaN" ? '<span class="na">NaN</span>' : esc(x);
const tinte = c => "--c:" + c[0] + ";--f:" + c[1];
const RES = [null, /groupby\((?:[^()\[\]]|\[[^\]]*\])*\)/, /\.(?:mean|size|count|max|min|sum|agg|transform|filter)\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\)/, null];
const quieto = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
function render({ model, el }) {
  const V = model.get("variantes") || [];
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="gr"><div class="gr-cab"><span class="gr-tit"></span><span class="gr-etq"></span></div><p class="gr-idea"></p>' +
    (V.length > 1 ? '<div class="gr-fil gr-var" role="group" aria-label="Qué código">' + V.map((v, i) => '<button type="button" class="gr-b" data-v="' + i + '">' + md(v.nombre) + "</button>").join("") + "</div>" : "") +
    '<pre></pre><div class="gr-esc"></div><p class="gr-narr" aria-live="polite"></p><div class="gr-fil gr-pas"></div></div>';
  const q = s => el.querySelector(s), esce = q(".gr-esc"); let v = 0, k = 0, alto = 0;
  q(".gr-tit").textContent = model.get("titulo") || ""; q(".gr-etq").textContent = model.get("etiqueta") || ""; q(".gr-idea").innerHTML = md(model.get("idea") || "");
  const fila = (celdas, num, x = {}) => '<div role="row" class="gr-r ' + (x.cl || "") + '"' + (x.id !== undefined ? ' data-i="' + x.id + '"' : "") + ' style="grid-template-columns:' + x.an + (x.t ? ";" + x.t : "") + '">' + celdas.map((c, j) => '<span role="' + (x.h ? "columnheader" : "cell") + '" class="' + (num[j] ? "n " : "") + ((x.m || {})[j] || "") + '">' + (x.h ? esc(c) : cel(c)) + "</span>").join("") + "</div>";
  function escena(vi, ki) {
    const o = V[vi].op, S = V[vi].visto, T = S.tabla, G = S.grupos, de = {}; G.forEach((g, j) => g.filas.forEach(i => de[i] = j));
    const C = T.columnas, porJ = o.por.map(p => C.indexOf(p)), valJ = o.columna ? C.indexOf(o.columna) : -1, mk = Object.fromEntries(porJ.map(j => [j, "mira"]));
    const ancho = C.map((c, j) => T.num[j] ? "minmax(0,.62fr)" : j < 2 || c === "grupo" ? "minmax(0,.9fr)" : "minmax(0,1.25fr)").join(" ");
    if (ki === 0) return '<div class="gr-t" role="table" aria-label="La tabla">' + fila(C, T.num, { h: 1, cl: "h", an: ancho, m: mk }) + T.filas.map((f, i) => fila(f, T.num, { id: i, an: ancho, m: Object.fromEntries(porJ.map(j => [j, "k"])) })).join("") + "</div>";
    if (ki < 3) {
      const ver = [0].concat(valJ > 0 ? [valJ] : []), an = valJ > 0 ? "minmax(0,1fr) auto" : "minmax(0,1fr)";
      const carta = (g, j, c, fuera) => '<section class="gr-g' + (fuera ? " fuera" : "") + (ki === 2 && g.va ? " va" : "") + '" data-g="' + j + '" style="' + tinte(c) + '"><b><span>' + esc(fuera ? "Se quedan fuera" : g.clave.join(" · ")) + "</span><small>" + g.filas.length + (g.filas.length === 1 ? " fila" : " filas") + "</small></b>" +
        '<div class="gr-t" role="table" aria-label="' + esc(fuera ? "Fuera" : g.clave.join(", ")) + '">' + g.filas.map(i => fila(ver.map(x => T.filas[i][x]), ver.map(x => T.num[x]), { id: i, an, cl: ki === 2 && valJ > 0 && T.filas[i][valJ] === "NaN" ? "no" : "" })).join("") + "</div>" +
        (ki === 2 && g.cuentas ? '<div class="gr-cu">' + g.cuentas.map(x => "<p><span>" + esc(x[0]) + "</span><strong>" + esc(x[1]) + "</strong></p>").join("") + "</div>" : "") + "</section>";
      return '<div class="gr-gs">' + G.map((g, j) => carta(g, j, COL[j % COL.length])).join("") + (S.fuera.length ? carta({ filas: S.fuera }, "x", GRIS, true) : "") + "</div>";
    }
    const R = S.salida, n = R.indice.length, sinI = o.tipo !== "cuenta", cab = (sinI ? [] : R.indice).concat(R.columnas), num = (sinI ? [] : R.indice.map(() => false)).concat(R.num);
    const an = sinI ? cab.map((c, j) => num[j] ? "minmax(0,.7fr)" : "minmax(0,1fr)").join(" ") : cab.map((c, j) => j < n ? "minmax(0,1.1fr)" : "minmax(0,1fr)").join(" ");
    return '<div class="gr-t" role="table" aria-label="El resultado">' + fila(cab, num, { h: 1, cl: "h", an }) + R.filas.map((f, i) => {
      const id = sinI ? S.quedan[i] : undefined, j = sinI ? de[id] : i, m = sinI ? (o.tipo === "reparte" ? { [cab.length - 1]: "nu" } : {}) : Object.fromEntries(R.indice.map((x, y) => [y, "k"]));
      return fila(sinI ? f.slice(n) : f, num, { an, cl: "c", id: sinI ? id : "g" + i, m, t: tinte(j === undefined ? GRIS : COL[j % COL.length]) });
    }).join("") + "</div>";
  }
  const cajas = () => { const m = {}; esce.querySelectorAll("[data-i]").forEach(x => m[x.dataset.i] = x.getBoundingClientRect()); esce.querySelectorAll("[data-g]").forEach(x => m["g" + x.dataset.g] = x.getBoundingClientRect()); return m; };
  function pinta(mueve) {
    const antes = mueve && !quieto() ? cajas() : null, X = V[v];
    esce.innerHTML = escena(v, k);
    if (antes) { const t = esce.getBoundingClientRect(); esce.querySelectorAll("[data-i]").forEach((x, n) => {
      const a = antes[x.dataset.i]; if (!a || !x.animate) return; const b = x.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
      if (Math.abs(dx) + Math.abs(dy) > 1) x.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 520, delay: n * 28, easing: "cubic-bezier(.3,.7,.2,1)", fill: "backwards" });
    }); }
    const r = RES[k] && X.codigo.match(RES[k]);
    q("pre").innerHTML = r ? esc(X.codigo.slice(0, r.index)) + "<mark>" + esc(r[0]) + "</mark>" + esc(X.codigo.slice(r.index + r[0].length)) : esc(X.codigo);
    q(".gr-narr").innerHTML = md(X.pasos[k]);
    const N = ["La tabla", "Partir", "Calcular", { cuenta: "Juntar", reparte: "Repartir", elige: "Elegir" }[X.op.tipo]];
    const P = q(".gr-pas"), foco = P.contains(document.activeElement) && document.activeElement.dataset.p;
    P.innerHTML = '<button type="button" class="gr-b prim" data-p="s">' + (k < 3 ? "Paso ▶" : "Otra vez ↺") + "</button>" + N.map((n, i) => '<button type="button" class="gr-b" data-p="' + i + '"' + (i === k ? ' aria-current="step"' : "") + ">" + (i + 1) + ". " + n + "</button>").join("");
    P.querySelectorAll("button").forEach(b => b.onclick = () => { k = b.dataset.p === "s" ? (k + 1) % 4 : +b.dataset.p; pinta(true); });
    if (foco) P.querySelector('[data-p="' + foco + '"]').focus({ preventScroll: true });
    el.querySelectorAll("[data-v]").forEach((b, i) => b.setAttribute("aria-pressed", i === v));
  }
  // El hueco es el de la escena más alta: así, al dar un paso, lo de abajo no salta.
  function mide() {
    const w = esce.clientWidth; if (!w || w === alto) return; alto = w; esce.style.minHeight = ""; let m = 0;
    V.forEach((x, i) => { for (let j = 0; j < 4; j++) { esce.innerHTML = escena(i, j); m = Math.max(m, esce.scrollHeight); } });
    esce.style.minHeight = m + "px"; pinta(false);
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { v = +b.dataset.v; pinta(false); });
  pinta(false); const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(esce);
  return () => ro.disconnect();
}
export default { render };
