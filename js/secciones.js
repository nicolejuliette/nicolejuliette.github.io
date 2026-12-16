/* Rellena cada sección con los datos de data/ */
(() => {
  const { $, $$, el, img, proyecto } = W;
  const movil = "(max-width:760px) 92vw";

  /* Textos y piezas sueltas que se abren */
  $$("[data-ficha]").forEach(c => {
    const p = proyecto(c.dataset.ficha);
    if ("titulo" in c.dataset) c.append(el("h3", {}, p.nombre));
    if (p.bajada) c.append(el("p", { class: "bajada" }, p.bajada));
    c.append(el("p", {}, p.concepto), el("p", { class: "credito" }, [p.tipo && "Proyecto " + p.tipo.toLowerCase(), p.participacion].filter(Boolean).join(". ") + "."));
    if (p.aviso) c.append(el("p", { class: "aviso" }, p.aviso));
    c.append(el("button", { type: "button", class: "ver", onclick: () => W.abrir(p.id) }, "Ver proyecto", el("span", { class: "oculto" }, " " + p.nombre)));
  });
  $$("[data-pieza]").forEach(c => {
    const [pid, id] = c.dataset.pieza.split(":"), l = proyecto(pid).piezas.filter(x => x.img), i = l.findIndex(x => x.img === id);
    c.classList.add("pieza");
    c.append(el("button", { type: "button", "aria-label": "Ampliar: " + l[i].alt, onclick: () => W.ampliar(l, i) }, img(id, l[i].alt, movil + ", 60vw")));
  });
  $$("[data-video]").forEach(c => { const v = VIDEOS.find(x => x.video === c.dataset.video); c.append(W.video(v.video, v.titulo)); });

  CONTENIDO.presentacion.parrafos.forEach(t => $("#pres-parrafos").append(el("p", {}, t)));

  /* Índice con filtros y vista previa que sigue al cursor */
  const disc = { creativos: "Proyecto creativo", diseno: "Diseño visual", video: "Video", foto: "Fotografía" };
  const vista = $("#vista"), lista = $("#lista");
  const filas = PROYECTOS.map(p => {
    const f = el("li", {}, el("button", { type: "button", onclick: () => W.abrir(p.id), onpointerenter: e => { if (e.pointerType === "mouse") { vista.replaceChildren(img(p.portada, "", "280px", true)); vista.classList.add("si"); } } },
      el("span", { class: "n" }, p.nombre), el("span", { class: "d" }, p.social ? "Social media" : disc[p.disciplina]), el("span", { class: "t" }, p.tipo || "")));
    f.etiquetas = p.etiquetas; return f;
  });
  lista.append(...filas);
  lista.addEventListener("pointerleave", () => vista.classList.remove("si"));
  lista.addEventListener("pointermove", e => { vista.style.transform = `translate(${Math.min(e.clientX + 28, innerWidth - 300)}px,${Math.min(e.clientY - 120, innerHeight - 340)}px)`; });
  const usadas = ETIQUETAS.filter(t => PROYECTOS.some(p => p.etiquetas.includes(t)));
  const filtrar = t => {
    let n = 0; filas.forEach(f => { const si = !t || f.etiquetas.includes(t); f.hidden = !si; n += si; });
    $$("button", $("#filtros")).forEach(b => b.setAttribute("aria-pressed", (b.dataset.t || "") === t));
    $("#lista-estado").textContent = n === 1 ? "1 proyecto" : n + " proyectos";
  };
  ["", ...usadas].forEach(t => $("#filtros").append(el("button", { type: "button", "data-t": t, onclick: () => filtrar(t) }, t || "Todo")));
  filtrar("");

  /* Catalina y Cassandra */
  const dual = $("#dualidad"), rango = $("input", dual);
  const corte = () => dual.style.setProperty("--c", rango.value + "%");
  rango.addEventListener("input", corte); corte();

  /* Folleto de Iquitos */
  const iq = proyecto("iquitos").piezas;
  iq.forEach((x, i) => $("#folleto").append(el("button", { type: "button", "aria-label": "Ampliar: " + x.alt, onclick: () => W.ampliar(iq, i) }, img(x.img, x.alt, "(max-width:760px) 70vw, 24vw"))));

  /* Social media por marca */
  const soc = PROYECTOS.filter(p => p.social), panel = $("#social-panel");
  W.tabs($("#social-tabs"), soc.map(p => p.corto), i => {
    const p = soc[i], l = p.piezas.filter(x => x.img);
    $("#social").style.setProperty("--fondo", p.fondo); $("#social").style.setProperty("--tinta", p.tinta);
    panel.replaceChildren(
      el("div", { class: "social-texto" }, el("p", {}, p.concepto), el("p", { class: "credito" }, p.participacion + "."), el("button", { type: "button", class: "ver", onclick: () => W.abrir(p.id) }, "Ver todo", el("span", { class: "oculto" }, " de " + p.nombre))),
      el("div", { class: "social-piezas" }, ...l.map((x, j) => el("button", { type: "button", "aria-label": "Ampliar: " + x.alt, onclick: () => W.ampliar(l, j) }, img(x.img, x.alt, "(max-width:760px) 72vw, 30vw")))));
  });

  /* Tira de videos */
  const tira = $("#tira");
  VIDEOS.forEach(v => {
    const m = MEDIOS.video[v.video];
    tira.append(el("figure", { style: `--r:${m.w / m.h}` }, W.video(v.video, v.titulo, m.w > m.h ? "(max-width:760px) 92vw, 70vw" : "(max-width:760px) 72vw, 30vw"),
      el("figcaption", {}, el("strong", {}, v.titulo), el("span", {}, v.marca), v.proyecto && el("button", { type: "button", class: "ver", onclick: () => W.abrir(v.proyecto) }, "Ver proyecto"))));
  });
  $$("[data-mover]").forEach(b => b.onclick = () => tira.scrollBy({ left: b.dataset.mover * tira.clientWidth * .7, behavior: W.reducido ? "auto" : "smooth" }));

  /* Peruanos que sostienen */
  const per = proyecto("peruanos-que-sostienen").piezas;
  per.slice(1).forEach((x, i) => $("#peru-tira").append(el("button", { type: "button", "aria-label": "Ampliar: " + x.alt, onclick: () => W.ampliar(per, i + 1) }, img(x.img, x.alt, "(max-width:760px) 92vw, 46vw"))));

  /* Series en diapositivas */
  const ser = PROYECTOS.filter(p => p.serie); let s = ser[0], k = 0;
  const foto = () => {
    const orden = s.piezas.map((_, i) => (i + k) % s.piezas.length), caja = $("#serie-fotos");
    caja.replaceChildren(...orden.map((n, i) => { const x = s.piezas[n]; return el("button", { type: "button", tabindex: i ? -1 : 0, "aria-hidden": i ? "true" : null, "aria-label": "Ampliar: " + x.alt, onclick: () => { if (i) { k = n; foto(); } else W.ampliar(s.piezas, k); } }, img(x.img, x.alt, "(max-width:760px) 92vw, 70vw")); }));
    if (!W.reducido) caja.firstChild.firstChild.animate([{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0)" }], { duration: 650, easing: "cubic-bezier(.7,0,.15,1)" });
    $("#serie-cuenta").textContent = `${k + 1} de ${s.piezas.length}`;
  };
  W.tabs($("#series-tabs"), ser.map(p => p.nombre), i => {
    s = ser[i]; k = 0; $("#series").style.setProperty("--fondo", s.fondo); $("#series").style.setProperty("--tinta", s.tinta);
    $("#series").dataset.tono = s.id === "dirty-foto" ? "claro" : "oscuro"; $("#serie-texto").textContent = s.concepto; foto();
  });
  $$("[data-foto]").forEach(b => b.onclick = () => { k = (k + +b.dataset.foto + s.piezas.length) % s.piezas.length; foto(); });

  /* Lo que hago */
  const co = CONTENIDO.hago.competencias;
  co.forEach((c, i) => $("#competencias").append(el("span", {}, c), i < co.length - 1 ? ", " : "."));
  $("#programas").textContent = "Trabajo con " + CONTENIDO.hago.programas + ".";

  /* Contacto */
  const nombres = { whatsapp: "WhatsApp", correo: "Correo", instagram: "Instagram", linkedin: "LinkedIn", cv: "CV" };
  for (const [c, d] of Object.entries(CONTENIDO.contacto)) {
    const fuera = d.url.startsWith("http");
    $("#contacto-lista").append(el("li", {}, el("a", { href: d.url, target: fuera ? "_blank" : null, rel: fuera ? "noopener" : null }, el("span", {}, nombres[c] || c), d.texto)));
  }

  W.entrar($$(".pieza, .pres-foto, .hago h2, .contacto figure"));
})();
