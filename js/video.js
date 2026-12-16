/* Reproductor: miniatura, un solo video a la vez, sonido y pantalla completa */
(() => {
  const { el, img } = W;
  let actual = null;
  const pausar = W.pausarVideos = salvo => { if (actual && actual !== salvo) actual.pause(); };
  const min = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  W.video = (id, titulo, sizes = "(max-width:760px) 92vw, 50vw") => {
    const m = MEDIOS.video[id];
    const caja = el("div", { class: "rep", style: `aspect-ratio:${m.w}/${m.h}` });
    const tapa = el("button", { type: "button", class: "rep-tapa", "aria-label": `Reproducir ${titulo}`, onclick: iniciar },
      img("video-" + id, "", sizes), el("span", { class: "rep-play", "aria-hidden": "true" }), el("span", { class: "rep-dur" }, min(m.seg)));
    caja.append(tapa);
    let v;
    function iniciar() {
      v = el("video", { playsinline: true, preload: "auto", src: `assets/video/${id}.mp4`, "aria-label": titulo, poster: tapa.querySelector("img").currentSrc });
      const play = el("button", { type: "button", onclick: alternar }, "Pausa");
      const son = el("button", { type: "button", onclick: () => { v.muted = !v.muted; } }, "Silenciar");
      const barra = el("input", { type: "range", min: 0, max: 1000, value: 0, "aria-label": "Avance del video", oninput: () => { if (v.duration) v.currentTime = barra.value / 1000 * v.duration; } });
      const full = el("button", { type: "button", onclick: () => { if (document.fullscreenElement) document.exitFullscreen(); else if (v.requestFullscreen) v.requestFullscreen(); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen(); } }, "Pantalla completa");
      const mandos = el("div", { class: "rep-mandos" }, barra, play, son, full);
      v.addEventListener("click", alternar);
      v.addEventListener("play", () => { pausar(v); actual = v; play.textContent = "Pausa"; caja.classList.add("suena"); });
      v.addEventListener("pause", () => { play.textContent = "Reproducir"; caja.classList.remove("suena"); });
      v.addEventListener("volumechange", () => { son.textContent = v.muted ? "Activar sonido" : "Silenciar"; });
      v.addEventListener("timeupdate", () => { barra.value = v.currentTime / v.duration * 1000 || 0; });
      v.addEventListener("error", () => { caja.replaceChildren(el("p", { class: "rep-error" }, "No se pudo cargar el video. Recarga la página para intentarlo otra vez.")); });
      caja.replaceChildren(v, mandos);
      v.play().catch(() => {}); play.focus({ preventScroll: true });
      new IntersectionObserver(e => { if (!e[0].isIntersecting && !document.fullscreenElement) v.pause(); }).observe(caja);
    }
    function alternar() { v.paused ? v.play() : v.pause(); }
    return caja;
  };
})();
