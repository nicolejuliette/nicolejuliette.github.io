/* Videos dentro de teléfonos: se arrastran con el dedo o el mouse, y al tocar uno se ve */
(() => {
  const { el } = W, modelos = ["isla", "muesca", "punto", "claro", "gota"];
  let turno = 0;

  W.baraja = m => {
    const n = m.videos.length; let activo = 0;
    const tels = m.videos.map(([id, t]) => el("figure", { class: "tel m-" + modelos[turno++ % modelos.length] },
      el("div", { class: "tel-marco" }, el("div", { class: "tel-pantalla" }, el("div", { class: "tel-alto", "aria-hidden": "true" }, el("i")), W.video(id, `${t}, ${m.nombre}`, "(max-width:760px) 66vw, (max-width:1000px) 32vw, 22vw"))),
      el("figcaption", {}, t)));
    const pista = el("div", { class: "tel-pista" }, ...tels);
    const ir = i => {
      activo = (i + n) % n;
      tels.forEach((f, k) => {
        let d = k - activo; if (n > 2) d = (d + n + 1) % n - 1;      // con tres, siempre uno a cada lado
        f.style.setProperty("--d", d); f.style.setProperty("--a", Math.abs(d)); f.style.setProperty("--c", k - (n - 1) / 2);
      });
      W.pausarVideos(tels[activo].querySelector("video"));
    };

    let x0 = null, y0 = 0, dx = 0, movio = false;
    pista.addEventListener("dragstart", e => e.preventDefault());
    pista.addEventListener("pointerdown", e => { if (n < 2 || e.button || e.target.closest(".rep-mandos")) return; x0 = e.clientX; y0 = e.clientY; dx = 0; movio = false; });
    const mover = e => {
      if (x0 === null) return;
      dx = e.clientX - x0;
      if (!movio && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) { movio = true; pista.classList.add("arrastra"); }
      if (movio) pista.style.setProperty("--arrastre", dx + "px");
    };
    const soltar = e => {
      if (x0 === null) return;
      x0 = null; pista.classList.remove("arrastra"); pista.style.setProperty("--arrastre", "0px");
      if (movio && e.type === "pointerup" && Math.abs(dx) > 45) { const i = activo + (dx < 0 ? 1 : -1); if (n > 2 || (i >= 0 && i < n)) ir(i); }
      setTimeout(() => { movio = false; });
    };
    addEventListener("pointermove", mover, { passive: true }); addEventListener("pointerup", soltar); addEventListener("pointercancel", soltar);
    pista.addEventListener("click", e => { if (movio) { e.preventDefault(); e.stopPropagation(); } }, true);
    tels.forEach((f, i) => {
      f.addEventListener("click", () => { if (i !== activo) ir(i); });
      f.addEventListener("focusin", e => { if (i !== activo && e.target.matches(":focus-visible")) ir(i); });
    });
    ir(0);
    return el("div", { class: "baraja" }, pista, n > 1 && el("div", { class: "tel-flechas" },
      el("button", { type: "button", "aria-label": `Video anterior de ${m.nombre}`, onclick: () => ir(activo - 1) }, "←"),
      el("button", { type: "button", "aria-label": `Video siguiente de ${m.nombre}`, onclick: () => ir(activo + 1) }, "→")));
  };
})();
