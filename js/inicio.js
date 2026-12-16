/* Intro en tres tiempos, espiral de piezas y frase principal */
(() => {
  const { $, $$, img } = W, T = TEMA.tiempos, raiz = document.documentElement;
  const intro = $("#intro"), frase = $("#frase"), helice = $("#helice"), zebra = $(".intro-zebra"), tinta = $(".intro-tinta");
  const suave = x => 1 - Math.pow(1 - x, 4), mezcla = (a, b, x) => a + (b - a) * x, lim = x => Math.max(0, Math.min(1, x));

  /* ---------- Espiral ---------- */
  const ids = TEMA.espiral.slice(0, innerWidth < 760 ? 10 : 14), N = ids.length;
  const cartas = ids.map(id => { const d = document.createElement("div"); d.append(img(id, "", "(max-width:760px) 30vw, 14vw", true)); helice.append(d); return d; });
  let giro = 0, px = 0, py = 0, sx = 0, sy = 0, t0 = null;    // t0: cuándo empezó el descenso
  let llegado = false;
  const colocar = (dt, t) => {
    if (!W.quieto && !W.reducido) giro += dt / 1000 / TEMA.vueltas.espiral * 2 * Math.PI;
    sx += (px - sx) * .05; sy += (py - sy) * .05;
    const a = helice.clientWidth, h = helice.clientHeight, chico = a < 760;
    const R = chico ? a * .58 : Math.min(a * .49, 940), alto = h * (chico ? .37 : .32), sc = lim(scrollY / h);
    const e = t0 === null ? 0 : (t - t0) / T.descenso;
    if (e > 1.6) llegado = true;
    cartas.forEach((c, i) => {
      const p = llegado || W.reducido ? 1 : suave(lim(e * 1.5 - i / N * .75)), u = 1 - p;
      const ang = i / N * 2 * Math.PI + giro + sx * .25 - u * 4.6 + sc * 1.2, cos = Math.cos(ang), sin = Math.sin(ang);
      const r = R * mezcla(.3, 1, p) * (1 + sc * .25);
      const x = sin * r, z = cos * r - R * .35, y = cos * (cos < 0 ? 1.34 : 1) * alto * (1 + sy * .18) * p - u * h * 1.15 + (i % 2 ? 1 : -1) * h * .018 - sc * h * .25;
      let cara = ang * 180 / Math.PI; if (cos < 0) cara += 180;
      c.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${(cara).toFixed(2)}deg) rotateZ(${(sin * 5).toFixed(2)}deg)`;
      c.style.opacity = mezcla(.38, 1, (cos + 1) / 2) * lim(p * 6);
    });
  };
  addEventListener("pointermove", e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; }, { passive: true });

  /* ---------- Frase: las tres palabras se turnan ---------- */
  const pals = $$(".pal"); let activa = 0, reloj = 0;
  const activar = i => { activa = i; pals.forEach((p, j) => p.toggleAttribute("data-activa", j === i)); };
  const turnos = () => { clearInterval(reloj); if (!W.reducido) reloj = setInterval(() => { if (!W.quieto && !document.hidden) activar((activa + 1) % 3); }, T.palabra); };
  pals.forEach((p, i) => p.addEventListener("pointerenter", () => { activar(i); turnos(); }));

  const mostrarHero = () => { t0 = performance.now(); frase.classList.add("viva"); activar(0); turnos(); };

  const pausa = $("#pausa");
  pausa.onclick = () => { W.quieto = !W.quieto; raiz.classList.toggle("quieto", W.quieto); pausa.setAttribute("aria-pressed", W.quieto); pausa.textContent = W.quieto ? "Reanudar movimiento" : "Pausar movimiento"; };
  if (W.reducido) pausa.hidden = true;

  W.bucle(helice, colocar);

  /* ---------- Tinta: escribe el nombre real de Nicole punto por punto ---------- */
  const mapa = new Image();
  const cargarMapa = new Promise(ok => { mapa.onload = ok; mapa.onerror = ok; mapa.src = window.TRAZO_NOMBRE || ""; setTimeout(ok, 1500); });
  const preparar = () => {
    const w = mapa.naturalWidth, h = mapa.naturalHeight; if (!w) return null;
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(mapa, 0, 0);
    const d = g.getImageData(0, 0, w, h).data, pos = [], cuando = [], fuerza = [];
    for (let i = 0; i < d.length; i += 4) if (d[i + 2] > 3) { pos.push(i); cuando.push((d[i] * 256 + d[i + 1]) / 65535); fuerza.push(d[i + 2]); }
    tinta.width = w; tinta.height = h;
    const ctx = tinta.getContext("2d"), sal = ctx.createImageData(w, h), hex = TEMA.colores.rosado;
    const rgb = [1, 3, 5].map(k => parseInt(hex.slice(k, k + 2), 16));
    pos.forEach(i => { sal.data[i] = rgb[0]; sal.data[i + 1] = rgb[1]; sal.data[i + 2] = rgb[2]; });
    return p => { const b = .012, q = p * (1 + b); for (let k = 0; k < pos.length; k++) sal.data[pos[k] + 3] = fuerza[k] * lim((q - cuando[k]) / b); ctx.putImageData(sal, 0, 0); };
  };

  /* ---------- Guion de la intro ---------- */
  let turno = 0;
  const correr = async () => {
    const yo = ++turno, vivo = () => yo === turno && !intro.hidden;
    const espera = ms => new Promise(ok => setTimeout(ok, ms));
    const anima = (ms, fn) => new Promise(ok => { const a = performance.now(); const p = () => { if (!vivo()) return ok(); const x = lim((performance.now() - a) / ms); fn(x); x < 1 ? requestAnimationFrame(p) : ok(); }; p(); });
    t0 = null; llegado = false; frase.classList.remove("viva"); clearInterval(reloj);
    intro.hidden = false; intro.className = "intro"; raiz.classList.add("fijo", "en-intro"); scrollTo(0, 0);
    $(".l1").textContent = $(".l2").textContent = ""; tinta.style.transform = ""; tinta.style.opacity = 1;
    raiz.style.setProperty("--cortina", T.cortina + "ms");
    await cargarMapa; await Promise.race([document.fonts.ready, espera(1200)]); if (!vivo()) return;
    const pintar = preparar();

    /* 1. El nombre */
    if (pintar) { await anima(T.nombre, x => pintar(x < .5 ? 1.6 * x * x + .2 * x : 1 - Math.pow(2 - 2 * x, 1.7) / 2)); if (!vivo()) return; await espera(T.pausaNombre); if (!vivo()) return; }

    /* El nombre viaja a su lugar en la cabecera mientras sube la cebra */
    const a = tinta.getBoundingClientRect(), b = $(".marca span").getBoundingClientRect();
    tinta.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(${b.width / a.width})`;
    intro.classList.add("dos"); await espera(T.cortina * .75); if (!vivo()) return;

    /* 2. portafolio creativo, letra por letra */
    for (const [sel, txt] of [[".l1", "portafolio"], [".l2", "creativo"]]) for (const l of txt) { $(sel).textContent += l; await espera(T.letra); if (!vivo()) return; }
    await espera(T.pausaTitulo); if (!vivo()) return;

    /* 3. La cebra se levanta y bajan las piezas */
    intro.classList.add("tres"); raiz.classList.remove("en-intro"); mostrarHero();
    await espera(T.cortina + 60); if (vivo()) cerrar();
  };
  const cerrar = () => { turno++; intro.hidden = true; raiz.classList.remove("fijo", "en-intro"); try { sessionStorage.setItem("intro", "1"); } catch {} if (t0 === null) mostrarHero(); };
  $(".intro-saltar").onclick = cerrar;
  addEventListener("keydown", e => { if (e.key === "Escape" && !intro.hidden) cerrar(); });
  $("#repetir").onclick = () => { try { sessionStorage.removeItem("intro"); } catch {} correr(); };
  if (W.reducido) $("#repetir").hidden = true;

  let vista = false; try { vista = sessionStorage.getItem("intro") === "1"; } catch {}
  if (W.reducido || vista || location.hash) mostrarHero(); else correr();
})();
