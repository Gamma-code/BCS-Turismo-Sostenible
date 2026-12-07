import { BASE_PATH } from "../config.js";

// Leaflet está dentro del repo, no en un CDN, para que el mapa también
// funcione sin conexión. Se carga la primera vez que alguien abre un mapa.
const RUTA = encodeURI(`${BASE_PATH}/vendor/leaflet`);
const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const CREDITO = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

let cargando = null;

function cargarLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (cargando) return cargando;

  cargando = new Promise((resolver, rechazar) => {
    const estilos = document.createElement("link");
    estilos.rel = "stylesheet";
    estilos.href = `${RUTA}/leaflet.css`;
    document.head.appendChild(estilos);

    const script = document.createElement("script");
    script.src = `${RUTA}/leaflet.js`;
    script.onload = () => resolver(window.L);
    script.onerror = () => rechazar(new Error("No se pudo cargar Leaflet"));
    document.head.appendChild(script);
  });

  return cargando;
}

function globoHTML(destino) {
  const foto = destino.foto
    ? `<img src="${encodeURI(`${BASE_PATH}/img/${destino.foto}.webp`)}" alt="" width="220" height="110" />`
    : "";

  return `
    <div class="globo">
      ${foto}
      <strong>${destino.title}</strong>
      <span>${destino.ubicacion}</span>
      <a href="${BASE_PATH}/destino/${destino.id}" data-link>Ver más ›</a>
    </div>`;
}

function avisoSinMapa(contenedor) {
  contenedor.innerHTML = `<p class="mapa-aviso">No se pudo cargar el mapa. Revisa tu conexión y vuelve a intentar.</p>`;
}

// Mapa del inicio: todos los destinos, encuadrados para que se vean juntos
export async function pintarMapaDestinos(contenedor, destinos) {
  let L;
  try {
    L = await cargarLeaflet();
  } catch (error) {
    avisoSinMapa(contenedor);
    return;
  }

  const mapa = L.map(contenedor, { scrollWheelZoom: false });
  L.tileLayer(TILES, { attribution: CREDITO, maxZoom: 18 }).addTo(mapa);

  const marcadores = destinos.map((destino) =>
    L.marker([destino.lat, destino.lon]).bindPopup(globoHTML(destino)).addTo(mapa)
  );

  if (marcadores.length) {
    mapa.fitBounds(L.featureGroup(marcadores).getBounds(), { padding: [30, 30] });
  }

  return mapa;
}

// Mapa de la ficha: un solo destino
export async function pintarMapaDestino(contenedor, destino) {
  let L;
  try {
    L = await cargarLeaflet();
  } catch (error) {
    avisoSinMapa(contenedor);
    return;
  }

  const mapa = L.map(contenedor, { scrollWheelZoom: false }).setView(
    [destino.lat, destino.lon],
    12
  );
  L.tileLayer(TILES, { attribution: CREDITO, maxZoom: 18 }).addTo(mapa);
  L.marker([destino.lat, destino.lon]).addTo(mapa);

  return mapa;
}
