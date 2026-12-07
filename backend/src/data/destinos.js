// Catálogo de destinos. Vive aquí y también en el backend: si el backend no
// responde, la app pinta con esta copia.
// "foto" es el nombre del archivo en img/ (sin extensión). Si un destino no
// tiene foto se deja en null y la tarjeta usa el color de su categoría.
export const DESTINOS = [
  {
    id: "1",
    title: "Isla Espíritu Santo",
    description:
      "Reserva de la Biósfera y Patrimonio de la Humanidad frente a La Paz, con playas vírgenes, colonia de lobos marinos y arrecifes para esnórquel.",
    meta: "Área Natural Protegida",
    tipo: "natural",
    ubicacion: "Bahía de La Paz, La Paz, BCS",
    horario: "Tours de día completo, octubre a junio",
    recomendacion:
      "Visitar únicamente con guías certificados y mantener distancia con la fauna marina.",
    foto: "isla-espiritu-santo",
    lat: 24.48,
    lon: -110.35,
  },
  {
    id: "2",
    title: "Playa Balandra",
    description:
      "Playa de aguas turquesas y poca profundidad, famosa por la formación rocosa 'El Hongo'. Su acceso está regulado para proteger el ecosistema.",
    meta: "Playa protegida",
    tipo: "natural",
    ubicacion: "25 km al norte de La Paz, BCS",
    horario: "8:00 a 18:00 hrs, aforo limitado",
    recomendacion:
      "No usar bloqueador solar convencional; llevar bolsa para tu propia basura.",
    foto: "playa-balandra",
    lat: 24.318,
    lon: -110.323,
  },
  {
    id: "4",
    title: "Cabo Pulmo",
    description:
      "Parque marino con uno de los arrecifes de coral más importantes del Pacífico americano. Es un ejemplo de recuperación gracias al cuidado de la comunidad local.",
    meta: "Parque nacional marino",
    tipo: "sostenible",
    ubicacion: "Los Cabos, BCS",
    horario: "Tours de esnórquel y buceo de 8:00 a 16:00",
    recomendacion:
      "Respetar las zonas de buceo autorizadas y no tocar ni pararse sobre el coral.",
    foto: "parque-nacional-cabo-pulmo",
    lat: 23.4333,
    lon: -109.4167,
  },
  {
    id: "5",
    title: "Todos Santos",
    description:
      "Pueblo Mágico con calles de adobe, galerías de arte, huertos orgánicos y una plaza histórica. Cerca están las playas del Pacífico.",
    meta: "Pueblo mágico",
    tipo: "historico",
    ubicacion: "Todos Santos, La Paz, BCS",
    horario: "Centro abierto todo el día; comercios de 10:00 a 18:00",
    recomendacion:
      "Comprar artesanía y alimentos a productores locales en lugar de cadenas.",
    foto: "todos-santos",
    lat: 23.4486,
    lon: -110.2228,
  },
  {
    id: "6",
    title: "Playa El Tecolote",
    description:
      "Playa familiar a las afueras de La Paz, con palapas y restaurantes frente al mar. Es el punto de salida de los tours a Isla Espíritu Santo.",
    meta: "Playa",
    tipo: "natural",
    ubicacion: "A 27 km de La Paz, BCS",
    horario: "Todos los días, 8:00 a 19:00",
    recomendacion:
      "Llevarte tu basura de regreso y no dejar restos de comida en la arena.",
    foto: "playa-el-tecolote",
    lat: 24.3214,
    lon: -110.3309,
  },
  {
    id: "7",
    title: "Catedral de Nuestra Señora de La Paz",
    description:
      "Catedral del centro histórico de La Paz, construida a finales del siglo XIX sobre el sitio de la antigua misión. Es el punto de referencia del casco antiguo.",
    meta: "Patrimonio histórico",
    tipo: "historico",
    ubicacion: "Centro histórico, La Paz, BCS",
    horario: "Todos los días, 7:00 a 20:00",
    recomendacion:
      "Es un templo en uso: evitar visitas durante las misas y guardar silencio.",
    foto: "catedral-de-nuestra-senora-de-la-paz",
    lat: 24.143,
    lon: -110.3157,
  },
  {
    id: "8",
    title: "Misión de Nuestra Señora de Loreto",
    description:
      "La primera misión jesuita de las Californias, fundada en 1697. Sitio histórico y religioso de arquitectura colonial, cabecera de todas las misiones de la región.",
    meta: "Patrimonio histórico",
    tipo: "historico",
    ubicacion: "Loreto, BCS",
    horario: "Todos los días, 9:00 a 19:00",
    recomendacion:
      "No apoyarse en los muros de piedra original ni usar flash dentro del recinto.",
    foto: "mision-de-nuestra-senora-de-loreto",
    lat: 26.0113,
    lon: -111.3406,
  },
  {
    id: "9",
    title: "Misión de San Ignacio Kadakaamán",
    description:
      "Misión jesuita de piedra volcánica construida en el siglo XVIII frente a la plaza de San Ignacio, en medio de un oasis de palmeras en pleno desierto.",
    meta: "Patrimonio histórico",
    tipo: "historico",
    ubicacion: "San Ignacio, Mulegé, BCS",
    horario: "Todos los días, 9:00 a 18:00",
    recomendacion:
      "El oasis es la fuente de agua del pueblo: no lavar nada ni dejar residuos en él.",
    foto: "mision-de-san-ignacio-kadakaaman",
    lat: 27.2972,
    lon: -112.8981,
  },
  {
    id: "10",
    title: "Malecón de La Paz",
    description:
      "Paseo costero de más de 5 km junto al mar de Cortés, con esculturas, restaurantes y vista a la bahía. Es el mejor lugar para ver el atardecer.",
    meta: "Paseo urbano",
    tipo: "recreativo",
    ubicacion: "La Paz, BCS",
    horario: "Abierto las 24 horas",
    recomendacion:
      "Usar los contenedores de separación del paseo; la basura de aquí termina en la bahía.",
    foto: "malecon-de-la-paz",
    lat: 24.1444,
    lon: -110.3193,
  },
  {
    id: "11",
    title: "Jardín Velasco (Parque Revolución)",
    description:
      "Plaza principal del centro de La Paz, punto de encuentro con kiosco, bancas y eventos culturales los fines de semana.",
    meta: "Paseo urbano",
    tipo: "recreativo",
    ubicacion: "Centro histórico, La Paz, BCS",
    horario: "Abierto las 24 horas",
    recomendacion:
      "Consumir en los puestos y negocios del centro para que la derrama se quede ahí.",
    foto: "jardin-velasco-parque-revolucion",
    lat: 24.1419,
    lon: -110.3147,
  },
  {
    id: "12",
    title: "Manglar El Mogote",
    description:
      "Ecosistema de manglar frente a la bahía de La Paz, con recorridos guiados en kayak para observar aves y vida marina sin alterar el entorno.",
    meta: "Ecosistema protegido",
    tipo: "sostenible",
    ubicacion: "El Mogote, La Paz, BCS",
    horario: "Tours de 7:00 a 11:00, según la marea",
    recomendacion:
      "No cortar raíces de mangle ni acercarse a las aves cuando están anidando.",
    foto: "manglar-el-mogote",
    lat: 24.16,
    lon: -110.34,
  },
  {
    id: "13",
    title: "Avistamiento de ballenas en Bahía Magdalena",
    description:
      "Una de las zonas de reproducción de ballena gris más importantes del mundo. Los tours siguen protocolos de distancia para no estresar a los animales.",
    meta: "Turismo de naturaleza",
    tipo: "sostenible",
    ubicacion: "Bahía Magdalena, Comondú, BCS",
    horario: "Temporada de diciembre a abril, salidas de 8:00 a 13:00",
    recomendacion:
      "Contratar solo prestadores con permiso y no pedirle al lanchero que se acerque más.",
    foto: "avistamiento-de-ballenas-en-bahia-magdalena",
    lat: 24.7833,
    lon: -112.1167,
  },
  {
    id: "14",
    title: "El Arco de Cabo San Lucas",
    description:
      "Formación rocosa en el extremo de la península, donde se encuentran el mar de Cortés y el océano Pacífico. Se visita en lancha o en kayak desde la bahía.",
    meta: "Formación natural",
    tipo: "natural",
    ubicacion: "Cabo San Lucas, Los Cabos, BCS",
    horario: "Paseos en lancha de 8:00 a 17:00",
    recomendacion:
      "La colonia de lobos marinos vive ahí: mantener distancia y no alimentarlos.",
    foto: "el-arco-de-cabo-san-lucas",
    lat: 22.8758,
    lon: -109.8946,
  },
  {
    id: "15",
    title: "Playa Los Cerritos",
    description:
      "Playa del Pacífico cerca de Todos Santos, conocida por sus olas para surf, su ambiente tranquilo y sus atardeceres. Hay escuela de surf y restaurantes frente al mar.",
    meta: "Playa",
    tipo: "recreativo",
    ubicacion: "Pescadero, La Paz, BCS",
    horario: "Todos los días, de día; cuidado con el oleaje",
    recomendacion:
      "No manejar sobre la arena ni dejar colillas: la playa es zona de anidación de tortuga.",
    foto: "playa-los-cerritos",
    lat: 23.3322,
    lon: -110.1731,
  },
  {
    id: "3",
    title: "Sierra de San Francisco",
    description:
      "Sitio Patrimonio Mundial de la UNESCO por sus pinturas rupestres de más de mil años, elaboradas por culturas prehispánicas de la península.",
    meta: "Patrimonio cultural / arqueológico",
    tipo: "historico",
    ubicacion: "Municipio de Mulegé, BCS",
    horario: "Visitas guiadas registradas ante el INAH",
    recomendacion:
      "No tocar las pinturas ni retirar piedras; contratar guías locales de la comunidad.",
    foto: null,
    lat: 27.535,
    lon: -112.965,
  },
];
