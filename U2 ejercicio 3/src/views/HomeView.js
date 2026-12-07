import DestinosService from "../services/destinosService.js";
import DestinoCard from "../components/DestinoCard.js";
import { sessionStorageSafe } from "../services/storageService.js";

// Filtro de búsqueda y tipos marcados: datos temporales de flujo de trabajo.

const FILTRO_KEY = "bcs_filtro_destinos";
const TIPOS_KEY = "bcs_tipos_destinos";

const TIPOS = [
  { id: "natural", etiqueta: "Natural", icono: "🏝️" },
  { id: "historico", etiqueta: "Histórico", icono: "⛪" },
  { id: "recreativo", etiqueta: "Recreativo", icono: "🏖️" },
  { id: "sostenible", etiqueta: "Sostenible", icono: "🌿" },
];

let destinosCargados = [];

// Si nunca se ha tocado un chip, están todos activos
export function tiposActivos() {
  const guardado = sessionStorageSafe.get(TIPOS_KEY);
  if (guardado === null) return TIPOS.map((t) => t.id);
  return guardado.split(",").filter(Boolean);
}

export function alternarTipo(tipo) {
  const activos = tiposActivos();
  const nuevos = activos.includes(tipo)
    ? activos.filter((t) => t !== tipo)
    : [...activos, tipo];
  sessionStorageSafe.set(TIPOS_KEY, nuevos.join(","));
  return nuevos;
}

export function filtrarDestinos(termino) {
  const texto = termino.trim().toLowerCase();
  const activos = tiposActivos();

  return destinosCargados.filter((destino) => {
    // Un destino sin tipo (por ejemplo si el backend todavía manda los datos
    // viejos) se muestra siempre, para no dejar la pantalla vacía
    if (destino.tipo && !activos.includes(destino.tipo)) return false;
    if (!texto) return true;
    return `${destino.title} ${destino.meta} ${destino.ubicacion}`
      .toLowerCase()
      .includes(texto);
  });
}

// Vuelve a pintar solo las tarjetas, sin tocar el resto de la página
export function repintarGrid(filtro) {
  const grid = document.getElementById("destinos-grid");
  if (!grid) return;

  const lista = filtrarDestinos(filtro);
  grid.innerHTML = lista.length
    ? lista.map((destino) => DestinoCard(destino)).join("")
    : `<p class="sin-resultados">No hay destinos con esos filtros.</p>`;
}

function chipsHTML() {
  const activos = tiposActivos();
  return TIPOS.map((t) => {
    const activo = activos.includes(t.id);
    return `
      <button type="button" class="chip-tipo ${activo ? "activo" : ""}"
              data-tipo="${t.id}" aria-pressed="${activo}">
        <span aria-hidden="true">${t.icono}</span> ${t.etiqueta}
      </button>`;
  }).join("");
}

export default function HomeView() {
  const filtroGuardado = sessionStorageSafe.get(FILTRO_KEY) ?? "";

  const service = new DestinosService();

  // Se pinta de inmediato con los datos que ya trae la app, sin esperar al
  // backend. Antes esto aguardaba hasta 8 segundos a que Render despertara.
  destinosCargados = service.obtenerLocales();

  // El backend se consulta por detrás y solo se repinta si trae algo distinto
  service.revalidar().then((frescos) => {
    if (!frescos || frescos.length === 0) return;
    destinosCargados = frescos;
    repintarGrid(filtroGuardado);
  });

  const destinosFiltrados = filtrarDestinos(filtroGuardado);

  // El router mete el HTML después de que esta función devuelve, por eso el
  // mapa se arma en el siguiente turno, cuando el contenedor ya existe
  setTimeout(async () => {
    const contenedor = document.getElementById("mapa-destinos");
    if (!contenedor) return;

    const { pintarMapaDestinos } = await import("../components/MapaDestinos.js");
    pintarMapaDestinos(contenedor, destinosCargados);
  }, 0);

  return `
    <section class="hero hero-con-foto">
      <h2>Descubre Baja California Sur de forma sostenible</h2>
      <p class="subtitle">
        Explora destinos naturales, históricos y recreativos, con sus horarios,
        su ubicación y cómo visitarlos sin dañarlos.
      </p>

      <div class="buscador">
        <label for="destino-filtro" class="sr-only">Buscar destino</label>
        <input
          type="text"
          id="destino-filtro"
          placeholder="Buscar por nombre o tipo..."
          value="${filtroGuardado.replace(/"/g, "&quot;")}"
          autocomplete="off"
        />
      </div>

      <svg class="hero-ola" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 L0,20 C150,4 300,4 450,14 C600,24 750,34 900,28 C1020,23 1110,12 1200,4 L1200,40 Z" />
      </svg>
    </section>

    <div class="destinos-layout">
      <aside class="panel-filtros">
        <h3>Filtrar por tipo</h3>
        <div class="chips-tipo" id="chips-tipo">${chipsHTML()}</div>
        <small>Los filtros se recuerdan si recargas, pero se olvidan al cerrar la pestaña.</small>
      </aside>

      <div class="grid" id="destinos-grid">
        ${destinosFiltrados.length
          ? destinosFiltrados.map((destino) => DestinoCard(destino)).join("")
          : `<p class="sin-resultados">No hay destinos con esos filtros.</p>`}
      </div>
    </div>

    <section class="mapa-seccion">
      <h3>Dónde están</h3>
      <div class="mapa" id="mapa-destinos"></div>
    </section>
  `;
}
