// juntar.mjs · Dos tablas se juntan fila a fila (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","izq","der","clave","verIzq":[…],"ver":[…],"variantes":[{"nombre","codigo","how"}]}
// herramientas/graba.py añade las tablas, el resultado de pandas y de qué dos filas sale cada una (herramientas/tablas.py).
const ESTILOS = `
.ju{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DDF0ED; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ju *{ box-sizing:border-box; min-width:0; } .ju p{ margin:0; }
.ju-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ju-tit{ font:700 18px/1.2 var(--titulo); } .ju-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ju-idea{ color:var(--sub); max-width:72ch; } .ju code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ju-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.ju-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ju-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; cursor:pointer; } .ju-b:hover{ background:var(--suave); } .ju-b:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .ju-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ju-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ju-b.prim:hover{ background:var(--oscuro); } .ju-b:disabled{ opacity:.4; cursor:default; } .ju-n{ font:600 13px var(--titulo); color:var(--banda); }
.ju-narr{ padding:10px 12px; background:var(--suave); }
.ju table{ border-collapse:separate; border-spacing:0; margin:0; width:auto; font:400 14px/1.2 var(--mono); font-variant-numeric:tabular-nums; } .ju th,.ju td{ border:0; border-bottom:1px solid var(--fila); padding:8px 10px; text-align:left; background:#fff; color:var(--tinta); white-space:nowrap; font-weight:400; } .ju thead th{ font-weight:600; border-bottom:2px solid var(--tinta); } .ju .n{ text-align:right; } .ju .na{ font-style:italic; color:var(--banda); }
.ju-dos{ display:grid; grid-template-columns:auto minmax(44px,110px) auto; justify-content:center; position:relative; align-items:start; } .ju-dos > div:nth-child(2){ grid-column:3; } .ju-dos svg{ position:absolute; inset:0; width:100%; height:100%; pointer-events:none; overflow:visible; }
.ju h4{ margin:0 0 5px; font:600 14px var(--mono); } .ju h4 small{ font:400 13px var(--mono); color:var(--banda); margin-left:8px; } .ju-clave{ color:var(--acento); }
.ju line{ stroke:#a9a9a9; stroke-width:1.5; } .ju line.on{ stroke:var(--acento); stroke-width:3; } .ju .on td{ background:#F6E4E9; } .ju .on td.ju-clave{ background:var(--acento); color:#fff; font-weight:600; } .ju .solo td{ background:var(--fondo); } .ju .solo td.ju-clave{ background:#5F5F5F; color:#fff; font-weight:600; } .ju .nueva td{ background:var(--verdes); color:#084f48; } .ju .nueva .na{ color:#084f48; font-weight:600; }
.ju-res{ display:grid; justify-content:center; align-content:start; border-top:1px solid var(--fila); padding-top:12px; }
@container (max-width:560px){ .ju table{ font-size:13px; } .ju th,.ju td{ padding:7px 7px; } .ju-dos{ grid-template-columns:auto 42px auto; } .ju-n{ flex-basis:100%; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s) + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const tabla = (t, clave, clase, filas) => "<table><thead><tr>" + t.cols.map((c, j) => '<th class="' + (t.num[j] ? "n " : "") + (c === clave ? "ju-clave" : "") + '">' + esc(c) + "</th>").join("") + "</tr></thead><tbody>" + (filas || t.f.map((_, i) => i)).map(i => '<tr class="' + clase(i) + '">' + t.f[i].map((x, j) => '<td class="' + (t.num[j] ? "n " : "") + (x === "NaN" ? "na " : "") + (t.cols[j] === clave ? "ju-clave" : "") + '">' + esc(x) + "</td>").join("") + "</tr>").join("") + "</tbody></table>";
function render({ model, el }) {
  const [I, D] = model.get("tablas"), V = model.get("variantes"), K = model.get("clave"), ki = I.cols.indexOf(K), kd = D.cols.indexOf(K);
  const casan = i => D.f.map((f, j) => j).filter(j => D.f[j][kd] === I.f[i][ki]), sueltas = D.f.map((_, j) => j).filter(j => !I.f.some(f => f[ki] === D.f[j][kd])), N = I.f.length + (sueltas.length ? 1 : 0);
  let v = 0, k = 0, ancho = 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ju"><div class="ju-cab"><span class="ju-tit">' + esc(model.get("titulo") || "") + '</span><span class="ju-etq">' + esc(model.get("etiqueta") || "") + '</span></div><p class="ju-idea">' + md(model.get("idea") || "") + "</p>" +
    (V.length > 1 ? '<div class="ju-fil" role="group" aria-label="Qué se hace con los que no casan">' + V.map((x, i) => '<button type="button" class="ju-b" data-v="' + i + '">' + esc(x.nombre) + "</button>").join("") + "</div>" : "") +
    '<pre class="ju-cod"></pre><div class="ju-dos"><div></div><div></div><svg aria-hidden="true"></svg></div><p class="ju-narr" aria-live="polite"></p><div class="ju-fil"><button type="button" class="ju-b" data-a aria-label="Paso anterior">◀</button><button type="button" class="ju-b prim" data-s>Paso ▶</button><button type="button" class="ju-b" data-f>Al final</button><span class="ju-n"></span></div><div class="ju-res"></div></div>';
  const q = s => el.querySelector(s), P = q(".ju-cod"), T = q(".ju-narr"), R = q(".ju-res"), dos = q(".ju-dos");
  function texto(x, n) {
    if (!n) return "Cada fila de `" + I.n + "` va a buscar su pareja a `" + D.n + "`. Se casan por la columna `" + K + "`.";
    if (n > I.f.length) { const s = sueltas.map(j => "`" + D.f[j][kd] + "`").join(" y "); return s + " solo está en `" + D.n + "`. " + (x.how === "right" || x.how === "outer" ? "Sale también, **con huecos** en lo de la izquierda." : "Nadie lo ha buscado: **se queda fuera**, y pandas no avisa."); }
    const f = I.f[n - 1], m = casan(n - 1).length, c = "`" + f[ki] + "`", quien = ki === 0 ? c : esc(f[0]) + " es del " + c + ", que";
    return m > 1 ? quien + " está **" + m + " veces** en `" + D.n + "`. Salen **" + m + " filas**, y lo suyo de la izquierda se repite." : m ? quien + " está una vez en `" + D.n + "`. Sale una fila." : quien + " no está en `" + D.n + "`. " + (x.how === "left" || x.how === "outer" ? "Sale igual, **con un hueco**." : "**Se queda fuera**, y pandas no avisa.");
  }
  function pinta() {
    const x = V[v], m = k && k <= I.f.length ? casan(k - 1) : k ? sueltas : [], final = k > I.f.length;
    P.textContent = x.codigo; T.innerHTML = md(texto(x, k));
    dos.children[0].innerHTML = "<h4>" + esc(I.n) + "</h4>" + tabla(I, K, i => i === k - 1 ? (m.length ? "on" : "solo") : ""); dos.children[1].innerHTML = "<h4>" + esc(D.n) + "</h4>" + tabla(D, K, j => m.includes(j) ? (final ? "solo" : "on") : "");
    const hecha = r => { const [i, j] = x.de[r]; return i === null ? final : i < k; }, F = x.de.map((_, r) => r).filter(hecha), nueva = r => { const [i] = x.de[r]; return i === null ? final : i === k - 1; };
    R.innerHTML = "<h4>resultado<small>" + F.length + (F.length === 1 ? " fila" : " filas") + "</small></h4>" + tabla(x.sal, K, r => nueva(r) ? "nueva" : "", F);
    q(".ju-n").textContent = "Paso " + k + " de " + N; q("[data-a]").disabled = !k; q("[data-s]").textContent = k < N ? "Paso ▶" : "Otra vez ↺"; q("[data-f]").disabled = k === N;
    el.querySelectorAll("[data-v]").forEach((b, i) => b.setAttribute("aria-pressed", i === v)); lineas();
  }
  function lineas() {
    const c = dos.getBoundingClientRect(), a = dos.children[0].querySelectorAll("tbody tr"), b = dos.children[1].querySelectorAll("tbody tr"); let h = "";
    I.f.forEach((_, i) => casan(i).forEach(j => { const x = a[i].getBoundingClientRect(), y = b[j].getBoundingClientRect(); h += '<line class="' + (i === k - 1 ? "on" : "") + '" x1="' + (x.right - c.left + 3) + '" y1="' + (x.top + x.height / 2 - c.top) + '" x2="' + (y.left - c.left - 3) + '" y2="' + (y.top + y.height / 2 - c.top) + '"/>'; }));
    q("svg").innerHTML = h;
  }
  function mide() {
    const w = R.clientWidth; if (!w || w === ancho) return; ancho = w; const Z = [P, T, R], h = [0, 0, 0], v0 = v, k0 = k; Z.forEach(x => { x.style.minHeight = "0"; });
    V.forEach((_, i) => { v = i; for (k = 0; k <= N; k++) { pinta(); Z.forEach((x, j) => { h[j] = Math.max(h[j], x.offsetHeight); }); } }); v = v0; k = k0; Z.forEach((x, j) => { x.style.minHeight = h[j] + "px"; }); pinta();
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { v = +b.dataset.v; pinta(); });
  q("[data-a]").onclick = () => { k--; pinta(); if (!k) q("[data-s]").focus({ preventScroll: true }); }; q("[data-s]").onclick = () => { k = (k + 1) % (N + 1); pinta(); }; q("[data-f]").onclick = () => { k = N; pinta(); q("[data-s]").focus({ preventScroll: true }); };
  pinta(); const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(R);
  const letras = () => { ancho = 0; mide(); }, F = document.fonts; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
export default { render };
