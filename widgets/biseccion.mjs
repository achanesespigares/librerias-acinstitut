// biseccion.mjs · Partir por la mitad hasta encerrar la solución (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","cuantos":10,"variantes":[{"nombre","f":"np.cos(x) - x","escrita":"cos x − x","entre":[0,1]}]}
// «curva» y «pasos» los escribe herramientas/graba.py (herramientas/ciencias.py).
const ESTILOS = `
.bi{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.bi *{ box-sizing:border-box; min-width:0; } .bi p{ margin:0; }
.bi-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .bi-tit{ font:700 18px/1.2 var(--titulo); } .bi-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.bi-idea{ color:var(--sub); max-width:72ch; } .bi code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.bi-cod{ margin:0; font:400 14.5px/1.7 var(--mono); background:var(--fondo); color:var(--tinta); padding:11px 14px; border-radius:8px; white-space:pre-wrap; overflow-wrap:anywhere; }
.bi-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.bi-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; min-width:44px; cursor:pointer; } .bi-b:hover{ background:var(--suave); } .bi-b:focus-visible,.bi input:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .bi-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .bi-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .bi-b.prim:hover{ background:var(--oscuro); } .bi-b:disabled{ opacity:.4; cursor:default; } .bi-n{ font:600 13px var(--titulo); color:var(--banda); }
.bi-narr{ padding:10px 12px; background:var(--suave); } .bi svg{ display:block; width:100%; height:auto; margin:0 auto; }
.bi svg{ max-width:640px; } .bi text{ font:400 14px var(--texto); fill:#333; } .bi .cu{ fill:none; stroke:var(--tinta); stroke-width:2.5; } .bi .ej{ stroke:#777; } .bi .zo{ fill:var(--acento); fill-opacity:.14; } .bi .mi{ stroke:var(--acento); stroke-width:2; stroke-dasharray:5 4; } .bi .ba{ fill:#c9c9c9; } .bi .ba.ah{ fill:var(--acento); }
.bi-narr{ min-height:4.5em; } @container (max-width:560px){ .bi-narr{ min-height:9.4em; } .bi .bi-n{ flex-basis:100%; } .bi text{ font-size:21px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const cabeza = m => "<style>" + ESTILOS + '</style><div class="bi"><div class="bi-cab"><span class="bi-tit">' + esc(m.get("titulo") || "") + '</span><span class="bi-etq">' + esc(m.get("etiqueta") || "") + '</span></div><p class="bi-idea">' + md(m.get("idea") || "") + "</p>";
const N = (x, d = 6) => String(+(+x).toFixed(d)).replace("-", "−");
function render({ model, el }) {
  const E = model.get("variantes"), W = 640, G = 250, L = 34, w = W - 2 * L; let v = 0, k = 0;
  el.innerHTML = cabeza(model) + (E.length > 1 ? '<div class="bi-fil" role="group" aria-label="Qué ecuación">' + E.map((x, i) => '<button type="button" class="bi-b" data-v="' + i + '">' + esc(x.nombre) + "</button>").join("") + "</div>" : "") + '<svg role="img"></svg><p class="bi-narr" aria-live="polite"></p><div class="bi-fil"><button type="button" class="bi-b" data-a aria-label="Paso anterior">◀</button><button type="button" class="bi-b prim" data-s>Partir ▶</button><span class="bi-n"></span></div></div>';
  const q = s => el.querySelector(s);
  function pinta() {
    const e = E[v], [a, b] = e.entre, P = e.pasos, p = P[k], lo = Math.min(...e.curva, 0), hi = Math.max(...e.curva, 0), X = x => L + (x - a) / (b - a) * w, Y = y => 14 + (hi - y) / (hi - lo) * (G - 28), n = e.curva.length - 1, H = G + 34 + P.length * 13;
    let s = '<rect class="zo" x="' + X(p.a) + '" width="' + Math.max(1.5, X(p.b) - X(p.a)) + '" y="6" height="' + (G - 12) + '"/><line class="ej" x1="' + L + '" x2="' + (W - L) + '" y1="' + Y(0) + '" y2="' + Y(0) + '"/><polyline class="cu" points="' + e.curva.map((y, i) => (L + i / n * w).toFixed(1) + "," + Y(y).toFixed(1)).join(" ") + '"/><line class="mi" x1="' + X(p.m) + '" x2="' + X(p.m) + '" y1="6" y2="' + (G - 6) + '"/><circle cx="' + X(p.m) + '" cy="' + Y(p.fm) + '" r="6" fill="#7A1F36"/>';
    [a, (a + b) / 2, b].forEach((x, i) => { s += '<text x="' + X(x) + '" y="' + (G + 16) + '" text-anchor="' + ["start", "middle", "end"][i] + '">' + N(x) + "</text>"; });
    P.slice(0, k + 1).forEach((z, i) => { s += '<rect class="ba' + (i === k ? " ah" : "") + '" x="' + X(z.a) + '" width="' + Math.max(1.5, X(z.b) - X(z.a)) + '" y="' + (G + 28 + i * 13) + '" height="9"/>'; });
    q("svg").setAttribute("viewBox", "0 0 " + W + " " + H); q("svg").setAttribute("aria-label", "Curva de " + e.escrita + ". La solución está entre " + N(p.a) + " y " + N(p.b)); q("svg").innerHTML = s;
    q(".bi-narr").innerHTML = md("La solución está entre **" + N(p.a) + "** y **" + N(p.b) + "**. En la mitad, " + N(p.m) + ", `" + e.escrita + "` vale " + N(p.fm, 4) + ". " + (p.fa > 0 === p.fm > 0 ? "Tiene el mismo signo que en la izquierda, así que nos quedamos con **la mitad derecha**." : "Ha cambiado de signo, así que nos quedamos con **la mitad izquierda**."));
    q(".bi-n").textContent = "Paso " + (k + 1) + " de " + P.length + " · ancho " + N(p.b - p.a); q("[data-a]").disabled = !k; q("[data-s]").textContent = k < P.length - 1 ? "Partir ▶" : "Otra vez ↺"; el.querySelectorAll("[data-v]").forEach((x, i) => x.setAttribute("aria-pressed", i === v));
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { v = +b.dataset.v; k = 0; pinta(); }); q("[data-s]").onclick = () => { k = (k + 1) % E[v].pasos.length; pinta(); }; q("[data-a]").onclick = () => { k--; pinta(); if (!k) q("[data-s]").focus({ preventScroll: true }); }; pinta();
}
export default { render };
