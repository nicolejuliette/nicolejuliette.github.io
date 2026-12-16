/* Rellena cada sección con los datos de data/ */
(() => {
  const { $, $$, el, img, proyecto } = W;
  const imagenes = pid => proyecto(pid).piezas.filter(x => x.img);
  const razon = id => MEDIOS.img[id].w / MEDIOS.img[id].h;
  const boton = (pid, id, sizes) => {
    const l = imagenes(pid), i = l.findIndex(x => x.img === id);
    return el("button", { type: "button", "aria-label": "Ver: " + l[i].alt, onclick: () => W.ampliar(l, i) }, img(id, l[i].alt, sizes));
  };
  /* Fila de imágenes a la misma altura, sin recortar ninguna */
  const fila = (c, pid, ids, ancho = 96) => {
    const suma = ids.reduce((a, id) => a + razon(id), 0); c.classList.add("fila");
    c.append(...ids.map(id => { const d = el("div", { class: "pieza" + (razon(id) > 1.15 ? " ancha" : ""), style: `--r:${razon(id)}` }, boton(pid, id, `(max-width:760px) 100vw, ${Math.round(ancho * razon(id) / suma)}vw`)); return d; }));
  };
  const ficha = (c, p, { titulo = true } = {}) => {
    if (titulo && p.nombre) c.append(el("h3", {}, p.nombre));
    if (p.bajada) c.append(el("p", { class: "bajada" }, p.bajada));
    if (p.concepto) c.append(el("p", {}, p.concepto));
    const credito = [p.tipo && "Proyecto " + p.tipo.toLowerCase(), p.disciplina !== "foto" && p.participacion, p.anio].filter(Boolean);
    if (credito.length) c.append(el("p", { class: "credito" }, credito.join(". ") + "."));
    if (p.aviso) c.append(el("p", { class: "aviso" }, p.aviso));
  };

  CONTENIDO.presentacion.parrafos.forEach(t => $("#pres-parrafos").append(el("p", {}, t)));

  /* Videos para redes, por marca */
  MARCAS.forEach(m => $("#marcas").append(
    el("article", { class: `marca-v v-${m.id} de-${m.videos.length}`, "data-tono": parseInt(m.fondo.slice(1, 3), 16) > 120 ? "claro" : "oscuro", style: `--fondo:${m.fondo};--tinta:${m.tinta}` },
      el("h3", {}, m.nombre),
      el("div", { class: "marca-videos" }, ...m.videos.map(([id, t]) => el("figure", {}, W.video(id, `${t}, ${m.nombre}`, "(max-width:760px) 78vw, (max-width:1000px) 48vw, 30vw"), el("figcaption", {}, t)))))));

  /* Series y flyers: primero el texto, después las piezas */
  $$("[data-sala]").forEach(c => { const p = proyecto(c.dataset.sala), t = el("div", { class: "sala-texto" }); ficha(t, p); c.style.cssText = `--fondo:${p.fondo};--tinta:${p.tinta}`; if (t.children.length) c.prepend(t); });
  $$("[data-flyers]").forEach(c => {
    const p = proyecto(c.dataset.flyers), t = el("div", { class: "flyers-texto" }); ficha(t, p); c.style.cssText = `--fondo:${p.fondo};--tinta:${p.tinta}`;
    c.append(t, ...imagenes(p.id).map(x => el("div", { class: "pieza" }, boton(p.id, x.img, "(max-width:760px) 100vw, (max-width:1000px) 48vw, 35vw"))));
  });
  $$("[data-ficha]").forEach(c => ficha(c, proyecto(c.dataset.ficha), { titulo: !("sinTitulo" in c.dataset) }));
  $$("[data-pieza]").forEach(c => { const [pid, id] = c.dataset.pieza.split(":"); c.classList.add("pieza"); c.append(boton(pid, id, c.matches(".gem-portada,.lleno,.vanna-a") ? "100vw" : `(max-width:760px) 100vw, ${c.matches(".ancho") ? 94 : 63}vw`)); });
  $$("[data-fila]").forEach(c => { const [pid, ids] = c.dataset.fila.split(":"); fila(c, pid, ids.split(",")); });
  $$("[data-video]").forEach(c => c.append(W.video(c.dataset.video, c.dataset.titulo, "94vw")));

  /* Folleto de Iquitos */
  imagenes("iquitos").forEach(x => $("#folleto").append(boton("iquitos", x.img, "(max-width:760px) 76vw, 26vw")));

  /* Lo que hago */
  CONTENIDO.hago.competencias.forEach(([v, l]) => $("#competencias").append(el("div", {}, el("dt", {}, v), el("dd", {}, ...l.map(x => el("span", {}, x))))));
  CONTENIDO.hago.programas.forEach(x => $("#programas").append(el("li", {}, x)));

  /* Contacto */
  const [frase, final] = CONTENIDO.cierre;
  $("#cierre").append(frase + " ", el("span", { class: "mente" }, final));
  const nombres = { whatsapp: "WhatsApp", correo: "Correo", instagram: "Instagram", linkedin: "LinkedIn" };
  for (const [c, d] of Object.entries(CONTENIDO.contacto)) {
    const fuera = d.url.startsWith("http");
    $("#contacto-lista").append(el("li", {}, el("a", { href: d.url, target: fuera ? "_blank" : null, rel: fuera ? "noopener" : null }, el("span", {}, nombres[c] || c), d.texto)));
  }

  W.entrar($$(".pieza, .pres-foto, .sobre"));
})();
