/* Lupa para ampliar imágenes y salto suave a un proyecto */
(() => {
  const { $, el, img, proyecto } = W, lupa = $("#lupa");

  W.ir = id => { const s = document.getElementById(id); if (s) s.scrollIntoView({ behavior: W.reducido ? "auto" : "smooth" }); };
  /* Los enlaces antiguos #proyecto/<id> llevan a la misma pieza dentro de la página */
  const porHash = () => { const m = location.hash.match(/^#proyecto\/(.+)/); if (m && proyecto(m[1])) { history.replaceState(null, "", "#" + m[1]); document.getElementById(m[1])?.scrollIntoView({ behavior: "instant" }); } };
  addEventListener("hashchange", porHash); addEventListener("load", porHash);

  let lista = [], n = 0, foco = null;
  const pintar = () => {
    const x = lista[n], foto = img(x.img, x.alt, "100vw", true), m = MEDIOS.img[x.img], larga = m && m.w / m.h < .6;
    const marco = el("div", { class: "lupa-marco", onclick: e => {
      if (larga) return;
      const z = lupa.classList.toggle("zoom");
      if (z) { const b = marco.getBoundingClientRect(); marco.scrollTo((marco.scrollWidth - b.width) * (e.clientX - b.left) / b.width, (marco.scrollHeight - b.height) * (e.clientY - b.top) / b.height); }
    } }, foto);
    lupa.classList.remove("zoom"); lupa.classList.toggle("larga", !!larga);
    const varias = lista.length > 1;
    lupa.replaceChildren(el("button", { type: "button", class: "cerrar", onclick: () => lupa.close() }, "Cerrar"), marco,
      el("div", { class: "lupa-pie" }, varias && el("button", { type: "button", "aria-label": "Anterior", onclick: () => mover(-1) }, "←"),
        el("p", {}, x.alt), varias && el("button", { type: "button", "aria-label": "Siguiente", onclick: () => mover(1) }, "→")));
  };
  const mover = d => { n = (n + d + lista.length) % lista.length; pintar(); $(`.lupa-pie button${d > 0 ? ":last-child" : ""}`, lupa)?.focus(); };
  W.ampliar = (l, i = 0) => { lista = l; n = Math.max(0, i); foco = document.activeElement; pintar(); lupa.showModal(); };
  lupa.addEventListener("keydown", e => { if (lista.length < 2) return; if (e.key === "ArrowRight") mover(1); if (e.key === "ArrowLeft") mover(-1); });
  lupa.addEventListener("close", () => { lupa.replaceChildren(); foco?.focus({ preventScroll: true }); });
  let x0 = null;
  lupa.addEventListener("touchstart", e => { x0 = e.touches.length === 1 && !lupa.classList.contains("zoom") ? e.touches[0].clientX : null; }, { passive: true });
  lupa.addEventListener("touchend", e => { if (x0 === null || lista.length < 2) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) mover(d < 0 ? 1 : -1); });
})();
