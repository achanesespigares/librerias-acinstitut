// figura.mjs · Un gráfico que crece con el código (libro de Librerías de Python · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","programa","variantes":[{"nombre","pasos":[{"codigo","t","figura"}]}]}
// Cada paso lleva el código entero hasta ahí. «figura» la dibuja Matplotlib y la guarda herramientas/graba.py (herramientas/dibujos.py).
const ESTILOS = `
.fi{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --banda:#5F5F5F; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; color-scheme:light; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.fi *{ box-sizing:border-box; min-width:0; } .fi p{ margin:0; }
.fi-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .fi-tit{ font:700 18px/1.2 var(--titulo); } .fi-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.fi-idea{ color:var(--sub); max-width:72ch; } .fi code{ font:500 13.5px var(--mono); background:var(--fondo); color:var(--tinta); padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.fi-cod{ margin:0; font:400 14px/1.65 var(--mono); background:var(--fondo); color:var(--tinta); padding:10px 0; border-radius:8px; } .fi-cod span{ display:block; padding:0 14px 0 calc(14px + 2ch); text-indent:-2ch; white-space:pre-wrap; overflow-wrap:anywhere; min-height:1.65em; border-left:4px solid transparent; } .fi-cod .nu{ background:#F6E4E9; border-left-color:var(--acento); }
.fi-im{ display:grid; justify-items:center; align-content:start; overflow-x:auto; } .fi-im img{ display:block; max-width:100%; height:auto; margin:0; background:#fff; }
.fi-fil{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.fi-b{ font:600 14px/1.1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 16px; min-height:44px; cursor:pointer; } .fi-b:hover{ background:var(--suave); } .fi-b:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; } .fi-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .fi-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .fi-b.prim:hover{ background:var(--oscuro); } .fi-b:disabled{ opacity:.4; cursor:default; } .fi-n{ font:600 13px var(--titulo); color:var(--banda); }
.fi-narr{ padding:10px 12px; background:var(--suave); }
@container (max-width:560px){ .fi-cod{ font-size:13px; } .fi-im img.gr{ max-width:none; width:560px; } .fi-im:has(.gr){ justify-items:start; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
function render({ model, el }) {
  const V = model.get("variantes"), uno = V.every(x => x.pasos.length === 1); let v = 0, k = 0, ancho = 0;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="fi"><div class="fi-cab"><span class="fi-tit">' + esc(model.get("titulo") || "") + '</span><span class="fi-etq">' + esc(model.get("etiqueta") || "") + '</span></div><p class="fi-idea">' + md(model.get("idea") || "") + "</p>" +
    (V.length > 1 ? '<div class="fi-fil" role="group" aria-label="Qué gráfico">' + V.map((x, i) => '<button type="button" class="fi-b" data-v="' + i + '">' + esc(x.nombre) + "</button>").join("") + "</div>" : "") +
    '<pre class="fi-cod" tabindex="-1"></pre><div class="fi-im"></div><p class="fi-narr" aria-live="polite"></p>' + (uno ? "" : '<div class="fi-fil"><button type="button" class="fi-b" data-a aria-label="Paso anterior">◀</button><button type="button" class="fi-b prim" data-s>Paso ▶</button><span class="fi-n"></span></div>') + "</div>";
  const q = s => el.querySelector(s), P = q(".fi-cod"), I = q(".fi-im"), T = q(".fi-narr");
  function pinta() {
    const S = V[v].pasos, p = S[k], f = p.figura, antes = k ? S[k - 1].codigo.split("\n") : null, quedan = antes ? [...antes] : [];
    P.innerHTML = p.codigo.split("\n").map(l => { const i = quedan.indexOf(l), nu = antes && i < 0; if (i >= 0) quedan.splice(i, 1); return '<span class="' + (nu ? "nu" : "") + '">' + (esc(l) || " ") + "</span>"; }).join("");
    I.innerHTML = '<img alt="' + esc(f.alt) + '" width="' + f.w + '" height="' + f.h + '"' + (f.w > 560 ? ' class="gr"' : "") + ' src="data:image/svg+xml;charset=utf-8,' + encodeURIComponent(f.svg) + '">'; T.innerHTML = md(p.t);
    if (!uno) { q(".fi-n").textContent = "Paso " + (k + 1) + " de " + S.length; q("[data-a]").disabled = !k; q("[data-s]").textContent = k < S.length - 1 ? "Paso ▶" : "Otra vez ↺"; }
    el.querySelectorAll("[data-v]").forEach((b, i) => b.setAttribute("aria-pressed", i === v));
  }
  function mide() {
    const w = I.clientWidth; if (!w || w === ancho) return; ancho = w; const Z = [P, I, T], h = [0, 0, 0], v0 = v, k0 = k; Z.forEach(x => { x.style.minHeight = "0"; });
    V.forEach((x, i) => { v = i; x.pasos.forEach((_, j) => { k = j; pinta(); const f = x.pasos[j].figura, a = f.w > 560 && w <= 560 ? 560 : Math.min(w, f.w); [P.offsetHeight, Math.ceil(f.h * a / f.w), T.offsetHeight].forEach((y, z) => { h[z] = Math.max(h[z], y); }); }); });
    v = v0; k = k0; Z.forEach((x, i) => { x.style.minHeight = h[i] + (i === 1 ? 1 : 0) + "px"; }); pinta();
  }
  el.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { v = +b.dataset.v; k = 0; pinta(); });
  if (!uno) { q("[data-a]").onclick = () => { k--; pinta(); if (!k) q("[data-s]").focus({ preventScroll: true }); }; q("[data-s]").onclick = () => { k = (k + 1) % V[v].pasos.length; pinta(); }; }
  pinta(); const ro = new ResizeObserver(() => requestAnimationFrame(mide)); ro.observe(I);
  const letras = () => { ancho = 0; mide(); }, F = document.fonts; if (F && F.addEventListener) F.addEventListener("loadingdone", letras);
  return () => { ro.disconnect(); if (F && F.removeEventListener) F.removeEventListener("loadingdone", letras); };
}
export default { render };
