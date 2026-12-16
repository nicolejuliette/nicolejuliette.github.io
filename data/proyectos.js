/* PROYECTOS. Cada bloque { ... } es un proyecto.
   disciplina: "diseno" | "foto"
   tipo: "Académico" | "Personal" | "Conceptual" | "Comercial" | null (null = no se muestra)
   anio: solo si está confirmado; si no, null
   fondo / tinta: colores propios del proyecto
   piezas: { img, alt } o { video, alt }. Los ids vienen de herramientas/medios.json */

window.PROYECTOS = [
  /* ---------- Proyectos creativos ---------- */
  {
    id: "gemelas-baquijano", nombre: "Gemelas Baquíjano", disciplina: "diseno", tipo: "Académico", anio: null,
    concepto: "Ficción ambientada en la Lima virreinal del siglo XVIII. Catalina y Cassandra son gemelas unidas por una maldición. La pureza funciona como apariencia y la oscuridad como poder; el vestuario, la caracterización y la ambientación cuentan quién es quién.",
    participacion: "Dirección, dirección de arte y edición de video",
    fondo: "#120D08", tinta: "#F3E6CF", portada: "gemelas-duo",
    piezas: [
      { video: "gemelas", alt: "Video de Gemelas Baquíjano" },
      { img: "gemelas-duo", alt: "Las gemelas sentadas en un salón antiguo, una de blanco y otra de negro" },
      { img: "gemelas-flyer", alt: "Flyer de Gemelas Baquíjano con fotos de la sesión" },
      { img: "gemelas-marca-blanca", alt: "Marca en relieve en la espalda de la gemela de blanco" },
      { img: "gemelas-marca-negra", alt: "Gemela de negro con la marca en el hombro y un dedo sobre los labios" },
      { img: "gemelas-retrato-blanco", alt: "Retrato de la gemela de blanco sentada en un sillón dorado" },
      { img: "gemelas-retrato-negro", alt: "Retrato de la gemela de negro con velo y rizos" },
      { img: "gemelas-rezo", alt: "Gemela de blanco reza frente a un altar de velas" },
      { img: "gemelas-espalda", alt: "Gemela de blanco de espaldas, con corsé y la marca a la vista" },
    ]
  },
  {
    id: "no-corras-contra-ti", nombre: "No corras contra ti", disciplina: "diseno", tipo: "Académico", anio: null,
    bajada: "Muévete por ti, no por culpa.",
    concepto: "Campaña conceptual sobre la bulimia y los trastornos de la conducta alimentaria. Correr puede ser cuidado o castigo: la pista del afiche une un inodoro y una mesa servida en un mismo circuito sin salida, y el spot acompaña a quien decide dejar de correr por culpa.",
    participacion: "Dirección, dirección de arte, grabación, edición y colorización",
    aviso: "Ejercicio universitario. No es una colaboración oficial con Adidas ni fue encargado por la marca.",
    fondo: "#7C2F1D", tinta: "#FBEFE4", portada: "nocorras-print",
    piezas: [
      { video: "nocorras", alt: "Spot de la campaña académica No corras contra ti" },
      { img: "nocorras-print", alt: "Afiche: una pista de atletismo ovalada une un inodoro y una mesa servida mientras una mujer corre" }
    ]
  },
  {
    id: "la-arena-maldita", nombre: "La arena maldita", disciplina: "diseno", tipo: "Académico", anio: null,
    bajada: "Landing page de una película creada por mí.",
    concepto: "Proyecto personal no oficial para el curso de Técnicas de diseño. La landing recorre portada, sinopsis, personajes y tráiler, con el rojo como única alarma sobre una playa de noche.",
    aviso: "Dramatización académica inspirada en un caso ocurrido en Perú. No afirma hechos sobre personas reales.",
    participacion: "Idea original y diseño de la landing page",
    fondo: "#0B0A0B", tinta: "#F2E9E4", portada: "arena-portada",
    piezas: [{ img: "arena-landing", alt: "Landing page completa de La arena maldita: portada, sinopsis, personajes y tráiler" }]
  },

  /* ---------- Diseño visual ---------- */
  {
    id: "mala-musa", nombre: "Mala Musa", disciplina: "diseno", tipo: "Comercial", anio: "2024",
    bajada: "Florida Baby, Nueva temporada y Pop-Up.",
    concepto: "Flyers por encargo para una marca independiente argentina y sus pop-ups. Las tres piezas comparten pulso editorial: mucho aire, fotografía en columnas y una caligrafía enorme que se sale de la caja.",
    participacion: "Diseño gráfico",
    fondo: "#F7F2E8", tinta: "#5E0D12", portada: "malamusa-florida",
    piezas: [
      { img: "malamusa-florida", alt: "Florida Baby, pieza de moda con seis fotos en azul y rojo alrededor de un título caligráfico" },
      { img: "malamusa-temporada", alt: "Nueva colección primavera verano de Mala Musa, ocho fotos en dos filas" },
      { img: "malamusa-popup", alt: "Afiche de pop-up en Miraflores con caligrafía rosada" }
    ]
  },
  {
    id: "tease", nombre: "Tease", disciplina: "diseno", tipo: "Comercial", anio: null,
    bajada: "Lima Baby, rosado chicle contra turquesa.",
    concepto: "Encargo para la marca. La modelo atraviesa las letras y el color hace el resto. El retoque limpia el fondo y sube el rosado hasta volverlo escenografía.",
    participacion: "Diseño gráfico, colorización y retoque fotográfico",
    fondo: "#3BEEE2", tinta: "#1B1216", portada: "tease-lima",
    piezas: [
      { img: "tease-lima", alt: "Afiche Lima Baby de Tease con una modelo recostada sobre letras caligráficas turquesa y rosadas" },
      { img: "tease-recostada", alt: "Fotografía retocada de la modelo recostada sobre fondo rosado" },
      { img: "tease-equilibrio", alt: "Fotografía retocada de la modelo en equilibrio sobre una pierna" },
      { img: "tease-piernas", alt: "Fotografía retocada de la modelo en el suelo con las piernas en alto" }
    ]
  },
  {
    id: "dirty-brand", nombre: "Dirty Brand", disciplina: "diseno", tipo: null, anio: "2026",
    bajada: "Dirty Millions y Dirty Egypt.",
    concepto: "Marca de streetwear con una paleta casi siempre en blanco y negro. Las piezas ordenan la colección como si fuera una carpeta de estudio.",
    participacion: "Diseño gráfico",
    fondo: "#E4E1DC", tinta: "#15120F", portada: "dirty-foto-agachadas",
    piezas: [
      { img: "dirty-coleccion", alt: "Lámina de las colecciones Dirty Millions y Dirty Egypt" },
      { img: "dirty-departament", alt: "Composición de libreta anillada con fotos de la marca" },
      { img: "dirty-millions", alt: "Ficha del polo Dirty Millions" },
      { img: "dirty-egypt", alt: "Ficha del polo Dirty Egypt" },
      { img: "dirty-popup", alt: "Flyer de pop-up con estética de computadora antigua" }
    ]
  },
  {
    id: "vanna-y-vida", nombre: "Vanna y Vida", disciplina: "diseno", tipo: null, anio: null,
    bajada: "Muñecos personalizados con nombre propio.",
    concepto: "Vanna y Vida transforma recuerdos y personas en muñecos personalizados. La identidad busca cercanía, ternura y nostalgia: un logotipo redondo con flor, guinda y rosados, y piezas para redes que hablan del cuidado.",
    participacion: "Identidad visual y piezas para redes",
    fondo: "#6B0A1F", tinta: "#FFD9EA", portada: "vanna-sistema",
    piezas: [
      { img: "vanna-sistema", alt: "Sistema de identidad de Vanna y Vida en tarjetas, celular y tabletas" },
      { img: "vanna-logo", alt: "Logotipo de Vanna y Vida" },
      { img: "vanna-tip-0", alt: "Portada del carrusel 5 tips de oro para cuidar tu muñeca" },
      { img: "vanna-tip-1", alt: "Tip 1, limpieza con delicadeza" },
      { img: "vanna-tip-2", alt: "Tip 2 del carrusel para cuidar tu muñeca" },
      { img: "vanna-tip-3", alt: "Tip 3 del carrusel para cuidar tu muñeca" },
      { img: "vanna-tip-4", alt: "Tip 4, protección con la caja Vanna Special" },
      { img: "vanna-tip-5", alt: "Tip 5 del carrusel para cuidar tu muñeca" }
    ]
  },
  {
    id: "incurable", nombre: "Incurable", disciplina: "diseno", tipo: "Comercial", anio: null,
    bajada: "Afiche para una obra de teatro.",
    concepto: "Encargo para el Círculo de Artes Escénicas de la Universidad de Lima. La obra se estrenó y el afiche se proyectó en pantalla grande en el Centro Cultural de la universidad. Un primer plano bañado en luz de colores: el maquillaje es el cartel. El título dibujado a mano muerde el borde superior y los créditos descansan sobre un bloque magenta.",
    participacion: "Diseño del afiche",
    fondo: "#FA5FB4", tinta: "#170A12", portada: "incurable",
    piezas: [{ img: "incurable", alt: "Afiche de Incurable: rostro en primer plano con luces de colores y título rosado" }]
  },
  {
    id: "iquitos", nombre: "Iquitos", disciplina: "diseno", tipo: null, anio: null,
    bajada: "Folleto ilustrado en cuatro caras.",
    concepto: "El río pasa de una cara a la otra y une delfín, guacamayo, palafitos y mapa en un solo paisaje. Está ilustrado en vector, con una paleta de atardecer amazónico.",
    participacion: "Ilustración y diseño editorial",
    fondo: "#F6C35B", tinta: "#0E3B2C", portada: "iquitos-1",
    piezas: [
      { img: "iquitos-1", alt: "Portada del folleto de Iquitos con un delfín rosado" },
      { img: "iquitos-2", alt: "Cara del folleto dedicada al delfín rosado" },
      { img: "iquitos-3", alt: "Cara del folleto Explora la Amazonía" },
      { img: "iquitos-4", alt: "Cara del folleto con mapa y datos de viaje" }
    ]
  },

  /* ---------- Social media y publicidad digital ---------- */
  {
    id: "siglo-xxi", nombre: "Siglo XXI Medical Spa", corto: "Medical Spa", disciplina: "diseno", social: true, tipo: "Comercial", anio: null,
    concepto: "Campañas de tratamientos faciales. Piel luminosa en primer plano, lilas y rosados suaves, y el dato clave siempre a la vista.",
    participacion: "Diseño gráfico",
    fondo: "#E9D7E6", tinta: "#3E2340", portada: "spa-exosomas",
    piezas: [
      { img: "spa-exosomas", alt: "Flyer Conoce los exosomas" }, { img: "spa-toxina", alt: "Flyer de toxina botulínica" },
      { img: "spa-facial", alt: "Flyer de facial más hidralips" }, { img: "spa-ipl", alt: "Flyer de depilación IPL" },
      { img: "spa-navidad", alt: "Flyer Mis deseos para esta Navidad" }
    ]
  },
  {
    id: "central-peru", nombre: "Central Perú Distribuciones", corto: "Central Perú", disciplina: "diseno", social: true, tipo: "Comercial", anio: null,
    concepto: "Vasos y bowls con logo propio. Un azul continuo convierte tres flyers en una sola vitrina.",
    participacion: "Diseño gráfico",
    fondo: "#0B5CC4", tinta: "#FFFFFF", portada: "cpd-almuerzo",
    piezas: [{ img: "cpd-marca", alt: "Flyer Tu marca en tu vaso, antes de pagar" }, { img: "cpd-sellada", alt: "Flyer Tu bebida, sellada con identidad" }, { img: "cpd-almuerzo", alt: "Flyer Cada almuerzo llega con tu marca" }]
  },
  {
    id: "lt-inmuebles", nombre: "LT Inmuebles", corto: "LT Inmuebles", disciplina: "diseno", social: true, tipo: "Comercial", anio: null,
    concepto: "Preguntas que un propietario sí se hace, en marino y dorado.",
    participacion: "Diseño gráfico",
    fondo: "#1E2140", tinta: "#F3E7D3", portada: "lt-herencia",
    piezas: [{ img: "lt-herencia", alt: "Flyer Heredaste un inmueble" }, { img: "lt-venta", alt: "Flyer Meses publicando tu inmueble y no se vende" }, { img: "lt-valor", alt: "Flyer Cuánto vale hoy tu inmueble" }, { img: "lt-foto", alt: "Flyer Fotos y ficha profesional" }, { img: "lt-impuestos", alt: "Flyer Cuánto pagarás de impuestos al vender tu propiedad" }, { img: "lt-terreno", alt: "Flyer Terreno en Santa María, Huacho" }]
  },
  {
    id: "elite-14", nombre: "Elite 14", corto: "Elite 14", disciplina: "diseno", social: true, tipo: "Comercial", anio: null,
    concepto: "Un edificio de solo 14 departamentos en Surco. El número es el protagonista.",
    participacion: "Diseño gráfico",
    fondo: "#3A2F22", tinta: "#F2E6CC", portada: "elite-14",
    piezas: [{ img: "elite-14", alt: "Post Solo 14 departamentos disponibles" }]
  },
  {
    id: "avicena", nombre: "Avicena Oftalmólogos", corto: "Avicena", disciplina: "diseno", social: true, tipo: "Comercial", anio: null,
    concepto: "Prevención visual explicada en segundos: azul, naranja y una sola idea por pieza.",
    participacion: "Diseño gráfico",
    fondo: "#1F3FA8", tinta: "#FFFFFF", portada: "avicena-40",
    piezas: [{ img: "avicena-40", alt: "Flyer Después de los 40, un control de la vista cada año" }, { img: "avicena-glauco", alt: "Flyer Glauco check" }, { img: "avicena-familia", alt: "Flyer Si cuida a un adulto mayor" }, { img: "avicena-catarata", alt: "Flyer La catarata tiene tratamiento" }, { img: "avicena-consulta", alt: "Flyer Consulta oftalmológica" }]
  },
  {
    id: "medison", nombre: "Medison Salud", corto: "Medison", disciplina: "diseno", social: true, tipo: "Comercial", anio: null,
    concepto: "Precio, qué incluye y a quién escribirle. Información médica sin ruido.",
    participacion: "Diseño gráfico",
    fondo: "#CFE6F2", tinta: "#0C2C5A", portada: "medison-padres",
    piezas: [{ img: "medison-abdominal", alt: "Flyer Ecografía abdominal" }, { img: "medison-padres", alt: "Flyer Chequea a mamá y papá" }]
  },

  /* ---------- Fotografía ---------- */
  {
    id: "peruanos-que-sostienen", nombre: "Peruanos que sostienen", disciplina: "foto", tipo: null, anio: null,
    bajada: "Serie fotográfica documental.",
    concepto: "Explora el trabajo informal como parte fundamental de la cultura visual peruana. La serie se centra en quienes ocupan playas, mercados y calles, y los reconoce como protagonistas. Invita a mirar con detenimiento lo ordinario y la belleza de quienes sostienen la ciudad con su trabajo diario.",
    participacion: "Fotografía",
    fondo: "#F7F2E8", tinta: "#15120F", portada: "peru-globos",
    piezas: [
      { img: "peru-globos", alt: "Vendedor sostiene una nube enorme de globos en la calle" },
      { img: "peru-helados", alt: "Heladero de amarillo con su carrito frente al mar" },
      { img: "peru-peces", alt: "Vendedor junto a una pared de bolsas con peces" },
      { img: "peru-vendedora", alt: "Vendedora sentada entre canastas, con el rostro cubierto por la gorra" },
      { img: "peru-pescado", alt: "Puesto de pescado en el mercado" },
      { img: "peru-carrito", alt: "Vendedor de rojo empuja su carrito junto a un muro" },
      { img: "peru-cenital", alt: "Vendedores de comida vistos desde arriba" },
      { img: "peru-sombrilla", alt: "Heladero pasa junto a una sombrilla en la playa" }
    ]
  },
  {
    id: "dirty-foto", nombre: "Dirty Brand, sesión", disciplina: "foto", serie: true, tipo: null, anio: null,
    concepto: "Fotografía de marca, entre grafitis y malecón.", participacion: "Fotografía",
    fondo: "#E4E1DC", tinta: "#15120F", portada: "dirty-foto-chicos",
    piezas: [
      { img: "dirty-foto-agachadas", alt: "Dos modelos agachadas junto a un muro con grafitis" }, { img: "dirty-foto-chicos", alt: "Tres modelos con lentes oscuros en encuadre inclinado" },
      { img: "dirty-foto-atardecer", alt: "Dos modelos al atardecer" }, { img: "dirty-foto-espalda", alt: "Dos modelos, una muestra el estampado de la espalda" },
      { img: "dirty-foto-egypt", alt: "Modelo con polo blanco Dirty Egypt" }, { img: "dirty-foto-grupo", alt: "Tres modelos en cuclillas vistas desde arriba" }, { img: "dirty-foto-trio", alt: "Tres modelos con polos Dirty frente al mar" }
    ]
  },
  {
    id: "flash", nombre: null, disciplina: "foto", serie: true, tipo: null, anio: null,
    concepto: null, participacion: "Fotografía",
    fondo: "#2A1B33", tinta: "#F6E7F2", portada: "flash-1",
    piezas: [{ img: "flash-1", alt: "Retrato con flash, top morado y brazo en alto" }, { img: "flash-2", alt: "Retrato con flash, mirada a cámara" }, { img: "neon-duo", alt: "Dos amigas abrazadas bajo luz rosada y verde" }, { img: "neon-sola", alt: "Retrato sentada en una cama bajo luz rosada y verde" }]
  },
  {
    id: "piel", nombre: null, disciplina: "foto", serie: true, tipo: null, anio: null,
    concepto: null, participacion: "Fotografía",
    fondo: "#101010", tinta: "#F4F4F2", portada: "piel-clavicula",
    piezas: [{ img: "piel-clavicula", alt: "Clavículas en blanco y negro" }, { img: "piel-mano", alt: "Dedos sobre la piel, en penumbra" }, { img: "piel-espalda", alt: "Espalda en blanco y negro" }, { img: "piel-rostro", alt: "Retrato cercano de un hombre mayor con gorro" }]
  },
  {
    id: "verano", nombre: null, disciplina: "foto", serie: true, tipo: null, anio: null,
    concepto: null, participacion: "Fotografía",
    fondo: "#1F8C93", tinta: "#FFF6E4", portada: "verano-mano",
    piezas: [{ img: "verano-mano", alt: "Chico extiende la mano hacia la cámara en la playa" }, { img: "verano-malecon", alt: "Amigos caminan por un malecón junto al mar" }, { img: "verano-sillas", alt: "Grupo en sillas de playa bajo una sombrilla" }, { img: "verano-amigos", alt: "Amigos sonríen a cámara en la playa" }, { img: "verano-sol", alt: "Chica sentada en la arena bajo el sol" }, { img: "verano-sombrillas", alt: "Playa llena de sombrillas junto al acantilado" }]
  }
];

/* VIDEOS PARA REDES SOCIALES, por marca y en orden de aparición. */
window.MARCAS = [
  { id: "siglo-xxi", nombre: "Siglo XXI Medical Spa", fondo: "#E9D7E6", tinta: "#3E2340", videos: [["spa-glass-skin", "Ritual coreano"], ["spa-laser", "Laser Removal"], ["spa-33", "33 años"]] },
  { id: "vanna", nombre: "Vanna y Vida", fondo: "#FFC4DC", tinta: "#6B0A1F", videos: [["vanna-coleccion", "Colección Fantasía"]] },
  { id: "elite", nombre: "Elite 14", fondo: "#2C2319", tinta: "#F2E6CC", videos: [["elite-14", "Solo 14 familias"]] },
  { id: "conduce", nombre: "Conduce Seguro VIP", fondo: "#FFC91F", tinta: "#15120F", videos: [["conduce-regalo", "Regala clases"], ["conduce-clase", "Tu primera clase"]] },
  { id: "pumoshi", nombre: "Pumoshi", fondo: "#F7F2E8", tinta: "#8E1F14", videos: [["pumoshi-historia", "Esta era mi puerta"], ["pumoshi-medida", "A la medida"], ["pumoshi-garaje", "¿Y si tu garaje se abriera solo?"]] },
  { id: "cpplast", nombre: "CPPLAST", fondo: "#0E2B2B", tinta: "#C9F25A", videos: [["cpplast-seminario", "Seminario en vivo"], ["cpplast-planta", "Casos reales de planta"]] },
  { id: "onco", nombre: "Onco Oral", fondo: "#D8ECEE", tinta: "#1E2657", videos: [["onco-antes", "Antes de iniciar"], ["onco-durante", "Durante el tratamiento"]] },
  { id: "larosa", nombre: "La Rosa Realty", fondo: "#17233F", tinta: "#F0DCA6", videos: [["larosa-zonas", "Compara zonas"], ["larosa-casas", "Una casa en Florida"]] }
];

/* PROYECTOS DESTACADOS: paneles que giran. Entre 5 y 8, por id. */
window.DESTACADOS = ["gemelas-baquijano", "mala-musa", "no-corras-contra-ti", "tease", "dirty-brand", "incurable", "vanna-y-vida", "peruanos-que-sostienen"];
