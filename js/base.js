/* Utilidades compartidas. Todo cuelga de window.W */
(() => {
  const r = document.documentElement, T = TEMA;
  for (const [k, v] of Object.entries(T.colores)) r.style.setProperty("--" + k, v);
  for (const [k, v] of Object.entries(T.tipografias)) r.style.setProperty("--f-" + k, v);

  const W = window.W = {
    $: (s, p = document) => p.querySelector(s),
    $$: (s, p = document) => [...p.querySelectorAll(s)],
    reducido: matchMedia("(prefers-reduced-motion: reduce)").matches,
    quieto: false,                       // lo cambia el botón "Pausar movimiento"
    proyecto: id => PROYECTOS.find(p => p.id === id),
    el(tag, attrs = {}, ...hijos) {
      const e = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else if (k === "class") e.className = v; else e.setAttribute(k, v === true ? "" : v);
      }
      e.append(...hijos.filter(h => h != null && h !== false));
      return e;
    },
    /* Imagen responsive. id de medios.json, o una ruta directa como "assets/img/foto.jpg" */
    img(id, alt = "", sizes = "100vw", pronto = false) {
      const m = MEDIOS.img[id], e = new Image();
      if (!pronto) e.loading = "lazy";
      e.decoding = "async"; e.alt = alt; e.draggable = false;
      if (!m) { e.src = id; return e; }
      e.width = m.w; e.height = m.h; e.style.backgroundColor = m.c; e.sizes = sizes;
      e.srcset = m.s.map(a => `assets/img/${id}-${a}.webp ${a}w`).join(", ");
      e.src = `assets/img/${id}-${m.s[Math.min(1, m.s.length - 1)]}.webp`;
      return e;
    },
    /* Llama a fn(dt, t) en cada cuadro solo mientras el elemento está en pantalla */
    bucle(elemento, fn) {
      let visible = false, id = 0, antes = 0;
      const paso = t => { const dt = Math.min(50, t - antes || 16); antes = t; fn(dt, t); id = visible ? requestAnimationFrame(paso) : 0; };
      new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; if (visible && !id) { antes = 0; id = requestAnimationFrame(paso); } }).observe(elemento);
    }
  };

  const leer = ruta => ruta.split(".").reduce((o, k) => o[k], CONTENIDO);
  W.$$("[data-texto]").forEach(e => e.textContent = leer(e.dataset.texto));
  W.$$("[data-img]").forEach(e => e.append(W.img(e.dataset.img, e.dataset.alt, e.dataset.sizes)));

  /* Tabs accesibles: flechas para moverse */
  W.tabs = (cont, items, alElegir) => {
    const bs = items.map((t, i) => W.el("button", { type: "button", role: "tab", onclick: () => elegir(i) }, t));
    const elegir = (i, foco) => { bs.forEach((b, j) => { b.setAttribute("aria-selected", i === j); b.tabIndex = i === j ? 0 : -1; }); if (foco) bs[i].focus(); alElegir(i); };
    cont.append(...bs);
    cont.addEventListener("keydown", e => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
      e.preventDefault(); elegir((bs.indexOf(document.activeElement) + d + bs.length) % bs.length, true);
    });
    elegir(0);
  };

  /* Color de la cabecera según la sección que tiene debajo */
  const cab = W.$("#cabecera"), tonos = W.$$("[data-tono]");
  const tono = () => { const y = 34; const s = tonos.filter(s => { const b = s.getBoundingClientRect(); return b.top <= y && b.bottom > y; }).pop(); if (s) cab.dataset.tono = s.dataset.tono; };
  let yAntes = 0;
  addEventListener("scroll", () => {
    tono(); const y = scrollY;
    if (Math.abs(y - yAntes) > 6) { cab.classList.toggle("fuera", y > yAntes && y > innerHeight * .8); yAntes = y; }
  }, { passive: true });
  cab.addEventListener("focusin", () => cab.classList.remove("fuera"));
  addEventListener("load", tono); tono();

  /* Menú móvil */
  const menu = W.$("#menu"), abrir = W.$(".abrir-menu");
  abrir.onclick = () => { menu.showModal(); abrir.setAttribute("aria-expanded", "true"); };
  menu.addEventListener("close", () => abrir.setAttribute("aria-expanded", "false"));
  menu.addEventListener("click", e => { if (e.target.closest("a,.cerrar")) menu.close(); });

  /* Entrada de elementos al hacer scroll */
  W.entrar = es => {
    if (W.reducido || !("IntersectionObserver" in window)) return;
    const o = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add("ya"); o.unobserve(x.target); } }), { rootMargin: "0px 0px -8% 0px" });
    es.forEach(e => { e.classList.add("entra"); o.observe(e); });
  };
})();
