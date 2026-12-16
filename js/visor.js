/* Proyecto abierto sin salir de la página, y lupa para ampliar imágenes */
(() => {
  const { $, el, img, proyecto } = W, visor = $("#visor"), lupa = $("#lupa");

  W.datos = p => {
    const dl = el("dl", { class: "datos" });
    const fila = (a, b) => b && dl.append(el("div", {}, el("dt", {}, a), el("dd", {}, b)));
    fila("Tipo", p.tipo); fila("Participación", p.participacion); fila("Año", p.anio); fila("Etiquetas", p.etiquetas.join(", "));
    return dl;
  };

  /* ---- Proyecto ---- */
  let regreso = null, conHistoria = false;
  W.abrir = (id, historia = true) => {
    const p = proyecto(id); if (!p) return;
    W.pausarVideos();
    if (!visor.open) regreso = document.activeElement;
    visor.style.setProperty("--fondo", p.fondo); visor.style.setProperty("--tinta", p.tinta);
    const imgs = p.piezas.filter(x => x.img);
    const i = PROYECTOS.indexOf(p), sig = PROYECTOS[(i + 1) % PROYECTOS.length];
    const piezas = p.piezas.map(x => {
      const m = MEDIOS.img[x.img || "video-" + x.video] || { w: 4, h: 5 }, r = m.w / m.h;
      return el("figure", { class: r > 1.2 ? "ancha" : "alta", style: `--r:${r}` }, x.video ? W.video(x.video, x.alt, "(max-width:760px) 92vw, 60vw")
        : el("button", { type: "button", "aria-label": "Ampliar: " + x.alt, onclick: () => W.ampliar(imgs, imgs.indexOf(x)) }, img(x.img, x.alt, r > 1.2 ? "92vw" : "(max-width:760px) 92vw, 44vw")));
    });
    visor.replaceChildren(
      el("button", { type: "button", class: "cerrar", onclick: () => visor.close() }, "Cerrar"),
      el("header", {}, el("h2", { id: "visor-titulo", tabindex: -1 }, p.nombre), el("div", { class: "visor-info" }, el("p", { class: "concepto" }, p.concepto), p.aviso && el("p", { class: "aviso" }, p.aviso), W.datos(p))),
      el("div", { class: "visor-piezas" }, ...piezas),
      el("button", { type: "button", class: "siguiente", onclick: () => W.abrir(sig.id) }, el("span", {}, "Siguiente proyecto"), sig.nombre));
    const h = "#proyecto/" + id;
    if (historia && location.hash !== h) { if (visor.open) history.replaceState(null, "", h); else { history.pushState(null, "", h); conHistoria = true; } }
    if (!visor.open) visor.showModal();
    document.documentElement.classList.add("fijo");
    visor.scrollTop = 0; $("#visor-titulo").focus({ preventScroll: true });
  };
  visor.addEventListener("close", () => {
    W.pausarVideos(); visor.replaceChildren(); document.documentElement.classList.remove("fijo");
    if (location.hash.startsWith("#proyecto/")) { if (conHistoria) history.back(); else history.replaceState(null, "", location.pathname + location.search); }
    conHistoria = false;
    if (regreso) regreso.focus({ preventScroll: true });
  });
  const porHash = () => { const m = location.hash.match(/^#proyecto\/(.+)/); if (m) W.abrir(m[1], false); else if (visor.open) { conHistoria = false; visor.close(); } };
  addEventListener("popstate", porHash); addEventListener("load", porHash);

  /* ---- Lupa ---- */
  let lista = [], n = 0, foco = null;
  const pintar = () => {
    const x = lista[n], foto = img(x.img, x.alt, "100vw", true);
    const marco = el("div", { class: "lupa-marco", onclick: e => {
      const z = lupa.classList.toggle("zoom");
      if (z) { const b = marco.getBoundingClientRect(); marco.scrollTo((marco.scrollWidth - b.width) * (e.clientX - b.left) / b.width, (marco.scrollHeight - b.height) * (e.clientY - b.top) / b.height); }
    } }, foto);
    lupa.classList.remove("zoom");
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
