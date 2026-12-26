// ajuste.mjs · Mueve la curva hasta que pase cerca de las medidas (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa"}
// «puntos», «mejor» y «prueba» los escribe herramientas/graba.py con curve_fit. La suma se hace aquí, con la misma fórmula: sala + (85 − sala)·e^(−k·t).
const ESTILOS = `
.aj{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.aj *{ box-sizing:border-box; min-width:0; } .aj p{ margin:0; }
.aj-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .aj-tit{ font:700 18px/1.2 var(--titulo); } .aj-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.aj-idea{ color:var(--sub); max-width:72ch; } .aj code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.aj-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.aj-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.aj-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .aj-b:hover{ background:var(--suave); } .aj-b:focus-visible,.aj input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .aj-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .aj-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .aj-b.prim:hover{ background:var(--oscuro); } .aj-b:disabled{ opacity:.4; cursor:default; } .aj-n{ font:600 13px var(--titulo); color:var(--banda); }
.aj-narr{ padding:10px 12px; background:var(--suave); } .aj svg{ display:block; width:100%; height:auto; margin:0 auto; }
.aj svg{ max-width:640px; } .aj text{ font:400 14px var(--texto); fill:#333; } .aj .cu{ fill:none; stroke:var(--acento); stroke-width:3; } .aj .ej{ stroke:#777; } .aj .re{ stroke:#e4e4e4; } .aj .fa{ stroke:#E07A2F; stroke-width:3; } .aj circle{ fill:var(--tinta); }
.aj label{ display:grid; grid-template-columns:9.5em 1fr 4.2em; gap:12px; align-items:center; font:600 14px var(--titulo); } .aj input{ width:100%; height:44px; margin:0; accent-color:var(--acento); cursor:pointer; } .aj label b{ font:600 16px var(--mono); text-align:right; } .aj-su{ font:600 16px var(--titulo); } .aj-su b{ font:600 22px var(--mono); color:var(--acento); }
.aj-narr{ min-height:4.5em; } @container (max-width:560px){ .aj label{ grid-template-columns:1fr auto; gap:0 12px; } .aj label input{ grid-column:1/-1; grid-row:2; } .aj text{ font-size:21px; } .aj-narr{ min-height:7.9em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="aj"><div class="aj-cab"><span class="aj-tit">' + esc(m.get("titulo") || "") + '</span><span class="aj-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="aj-idea">' + md(m.get("idea") || "") + "</p>";
const N = (x, d) => (+x).toFixed(d);
function render({ model, el }) {
  const P = model.get("puntos"), M = model.get("mejor"), W = 640, H = 330, L = 46, B = 34, X = t => L + t / 62 * (W - L - 12), Y = g => 12 + (90 - g) / 80 * (H - B - 12), f = (t, s, k) => s + (85 - s) * Math.exp(-k * t); let s = 30, k = .02, puesto = false;
  el.innerHTML = cabeza(model) + '<svg viewBox="0 0 ' + W + " " + H + '" role="img"></svg><label><span>Temperatura final</span><input type="range" data-s min="10" max="40" step="0.1" aria-label="Temperatura final, en grados"><b data-ns></b></label><label><span>Rapidez, k</span><input type="range" data-k min="0.005" max="0.12" step="0.0005" aria-label="Rapidez k"><b data-nk></b></label><p class="aj-su">Suma de los cuadrados: <b></b></p><p class="aj-narr" aria-live="polite"></p><div class="aj-fil"><button type="button" class="aj-b prim" data-m>Que lo haga curve_fit</button><button type="button" class="aj-b" data-o>Empezar de nuevo</button></div></div>';
  const q = x => el.querySelector(x);
  function pinta() {
    let h = ""; for (let g = 20; g <= 80; g += 20) h += '<line class="re" x1="' + L + '" x2="' + (W - 12) + '" y1="' + Y(g) + '" y2="' + Y(g) + '"/><text x="' + (L - 8) + '" y="' + (Y(g) + 5) + '" text-anchor="end">' + g + "</text>"; for (let t = 0; t <= 60; t += 20) h += '<text x="' + X(t) + '" y="' + (H - 10) + '" text-anchor="middle">' + t + (t === 60 ? " min" : "") + "</text>";
    h += '<line class="ej" x1="' + L + '" x2="' + (W - 12) + '" y1="' + Y(10) + '" y2="' + Y(10) + '"/>'; const C = []; for (let t = 0; t <= 62; t += 1) C.push(X(t).toFixed(1) + "," + Y(f(t, s, k)).toFixed(1));
    const S = P.reduce((a, [t, g]) => a + (g - f(t, s, k)) ** 2, 0); P.forEach(([t, g]) => { h += '<line class="fa" x1="' + X(t) + '" x2="' + X(t) + '" y1="' + Y(g) + '" y2="' + Y(f(t, s, k)) + '"/>'; }); h += '<polyline class="cu" points="' + C.join(" ") + '"/>'; P.forEach(([t, g]) => { h += '<circle cx="' + X(t) + '" cy="' + Y(g) + '" r="5"/>'; });
    q("svg").innerHTML = h; q("svg").setAttribute("aria-label", "Trece medidas de temperatura y la curva con final " + N(s, 1) + " y k " + N(k, 4) + ". Suma de cuadrados " + N(S, 1)); q("[data-ns]").textContent = N(s, 1) + "°"; q("[data-nk]").textContent = N(k, 4); q("[data-s]").value = s; q("[data-k]").value = k; q(".aj-su b").textContent = N(S, 1); el.dataset.suma = S;
    q(".aj-narr").innerHTML = md(puesto ? "`curve_fit` dice **" + N(M.sala, 1) + "°** y **k = " + N(M.k, 4) + "**, con una suma de " + N(M.suma, 1) + ". No hay otra pareja que la haga más pequeña." : S > 60 ? "Las rayas naranjas son los fallos: lo que separa la curva de cada medida. Hazlas cortas." : S > 12 ? "Cerca. Mueve **los dos** mandos: cambiar uno obliga a retocar el otro." : "Muy bien. A ojo ya no se nota la diferencia. Prueba a ver qué dice `curve_fit`.");
  }
  q("[data-s]").oninput = e => { s = +e.target.value; puesto = false; pinta(); }; q("[data-k]").oninput = e => { k = +e.target.value; puesto = false; pinta(); }; q("[data-m]").onclick = () => { s = M.sala; k = M.k; puesto = true; pinta(); }; q("[data-o]").onclick = () => { s = 30; k = .02; puesto = false; pinta(); }; pinta();
}
export default { render };
