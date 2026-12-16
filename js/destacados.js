/* Paneles que giran alrededor de un eje central */
(() => {
  const { $, $$, el, img, proyecto } = W, molino = $("#molino"), eje = $(".eje", molino), lista = $("#molino-lista");
  const ps = DESTACADOS.map(proyecto).filter(Boolean), N = ps.length;
  const paneles = ps.map((p, i) => {
    const m = MEDIOS.img[p.portada], d = el("div", { class: "panel", style: `--r:${m.w / m.h}` }, el("div", { class: "cara" }, img(p.portada, "", "(max-width:760px) 60vw, 36vw")), el("div", { class: "cara atras" }, img(p.portada, "", "(max-width:760px) 60vw, 36vw")));
    d.dataset.i = i; eje.append(d); return d;
  });
  const botones = ps.map((p, i) => { const b = el("button", { type: "button", onclick: () => W.abrir(p.id), onpointerenter: e => { if (e.pointerType === "mouse") buscar(i); }, onfocus: () => buscar(i) }, p.nombre); lista.append(el("li", {}, b)); return b; });

  let g = 20, v = 0, meta = null, arrastre = null, movido = 0, frente = -1, libre = 0;
  const paso = 360 / N, norm = x => ((x + 180) % 360 + 360) % 360 - 180;
  /* El panel "al frente" es el que abre hacia la derecha y hacia quien mira */
  const buscar = i => { meta = g + norm(-34 - (i * paso + g)); libre = performance.now() + 3500; };

  W.bucle(molino, (dt, t) => {
    if (arrastre === null) {
      if (meta !== null) { g += (meta - g) * Math.min(1, dt / 170); if (Math.abs(meta - g) < .05 && performance.now() > libre) meta = null; }
      else { const crucero = W.quieto || W.reducido ? 0 : 360 / (TEMA.vueltas.destacados * 1000); v += (crucero - v) * Math.min(1, dt / 700); g += v * dt; }
    }
    const s = W.quieto || W.reducido ? 0 : t / 1000;
    eje.style.transform = `rotateX(${(-6 + Math.sin(s * .33) * 6).toFixed(2)}deg) rotateZ(${(Math.sin(s * .21) * 7).toFixed(2)}deg)`;
    let mejor = 0, dif = 999;
    paneles.forEach((p, i) => { const a = norm(i * paso + g); p.style.transform = `rotateY(${a.toFixed(2)}deg) translateX(var(--hueco))`; const d = Math.abs(a + 34); if (d < dif) { dif = d; mejor = i; } });
    if (mejor !== frente) { frente = mejor; botones.forEach((b, i) => b.classList.toggle("activo", i === mejor)); }
  });

  molino.addEventListener("pointerdown", e => { arrastre = e.clientX; movido = 0; meta = null; molino.classList.add("agarrado"); });
  addEventListener("pointermove", e => { if (arrastre === null) return; const d = e.clientX - arrastre; arrastre = e.clientX; movido += Math.abs(d); g += d * .32; v = d * .32 / 16; });
  const soltar = () => { arrastre = null; molino.classList.remove("agarrado"); };
  addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);
  molino.addEventListener("click", e => { const p = e.target.closest(".panel"); if (p && movido < 8) W.abrir(ps[+p.dataset.i].id); });
})();
