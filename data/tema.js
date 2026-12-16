/* TEMA: colores, tipografías y tiempos de animación de toda la web.
   Cambia un valor, guarda y recarga la página. */
window.TEMA = {
  colores: {
    rosado: "#FFAECE",     // el rosado de tu nombre
    marfil: "#F7F2E8",
    crema: "#EBE2D2",
    blanco: "#FDFBF7",
    negro: "#15120F",
    grafito: "#312F28"     // fondo original de tus propuestas de nombre
  },
  tipografias: {
    // Inter: la letra y el interlineado de "Ejemplos de subtitulos.pdf"
    sans: 'Inter, "Helvetica Neue", Arial, sans-serif',
    // Inter Tight: solo "portafolio creativo", la portada y la frase final
    portafolio: '"Inter Tight", "Helvetica Neue", Arial, sans-serif',
    serif: '"Noto Serif Display", "Times New Roman", serif',
    manuscrita: '"Beth Ellen", cursive',      // "distintas"
    caligrafica: '"Pinyon Script", cursive'   // "con intención", "al post"
  },
  // Milisegundos
  tiempos: {
    nombre: 1900,          // tu nombre se escribe
    pausaNombre: 350,
    cortina: 900,          // pasos entre escenas
    letra: 60,             // cada letra de "portafolio creativo"
    pausaTitulo: 750,
    descenso: 2400,        // las piezas bajan en espiral
    palabra: 2800          // cuánto dura activa cada palabra de la frase
  },
  // Segundos que tarda una vuelta completa
  vueltas: { espiral: 70, destacados: 46 },
  // Piezas que bajan en espiral al inicio (ids de herramientas/medios.json)
  espiral: ["malamusa-florida", "gemelas-cassandra", "tease-lima", "peru-globos", "incurable", "dirty-foto-agachadas",
            "spa-exosomas", "iquitos-1", "gemelas-catalina", "nocorras-print", "flash-1", "vanna-tip-0", "dirty-coleccion", "cpd-almuerzo"]
};
