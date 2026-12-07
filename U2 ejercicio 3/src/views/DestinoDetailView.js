// Muestra el detalle de un destino y, además su clima actual

import { BASE_PATH } from "../config.js";
import { compartir, haySoporteDeCompartir } from "../services/compartirService.js";

// El botón de compartir se conecta una sola vez, al cargar el módulo
document.addEventListener("click", async (event) => {
  const boton = event.target.closest("[data-compartir]");
  if (!boton) return;

  const aviso = document.getElementById("compartir-aviso");
  const datos = {
    title: boton.dataset.titulo,
    text: boton.dataset.texto,
    url: boton.dataset.url,
  };

  const resultado = await compartir(datos);

  const mensajes = {
    nativo: "Compartido.",
    cancelado: "Cancelaste el menú de compartir.",
    portapapeles: "Tu navegador no tiene menú para compartir, así que copiamos la ficha al portapapeles.",
    manual: "No se pudo compartir ni copiar. Copia la dirección de la barra a mano.",
  };

  if (aviso) aviso.textContent = mensajes[resultado] ?? "";
});



// Galería: la foto principal grande y las otras tres al lado. Cada una lleva
// width y height para que no se mueva nada al cargar.
function galeriaHTML(destino) {
  if (!destino.foto) return "";

  const ruta = (variante) =>
    encodeURI(`${BASE_PATH}/img/${destino.foto}${variante}.webp`);

  const miniaturas = ["-2", "-3", "-4"]
    .map(
      (v, i) => `
        <img src="${ruta(v)}" alt="${destino.title}, foto ${i + 2}"
             width="800" height="533" loading="lazy" decoding="async" />`
    )
    .join("");

  return `
    <div class="galeria">
      <img class="galeria-principal" src="${ruta("")}" alt="${destino.title}"
           width="1000" height="667" decoding="async" />
      <div class="galeria-miniaturas">${miniaturas}</div>
    </div>
  `;
}

const ETIQUETAS = {
  natural: "Natural",
  historico: "Histórico",
  recreativo: "Recreativo",
  sostenible: "Sostenible",
};

const ESTADOS = ["pendiente", "planeado", "visitado"];

export default async function DestinoDetailView(params) {
  await import("../components/Lightbox.js");

  const { default: DestinosService } = await import(
    "../services/destinosService.js"
  );
  const service = new DestinosService();
  const destino = await service.getById(params?.id);

  if (!destino) {
    return `
      <div class="card">
        <h2>Destino no encontrado</h2>
        <p>No existe información para el id "${params?.id ?? "sin definir"}".</p>
        <a href="${BASE_PATH}/" data-link>← Volver al inicio</a>
      </div>
    `;
  }


  const { default: WeatherService } = await import(
    "../services/weatherService.js"
  );
  const weatherApi = new WeatherService();

  let climaHTML = "";
  try {
    const clima = await weatherApi.getCurrentWeather(destino.lat, destino.lon);
    climaHTML = `
      <div class="clima">
        <h3>Clima actual</h3>
        <p>${describirClima(clima.weathercode)} · ${clima.temperature}°C</p>
        <p><small>Viento: ${clima.windspeed} km/h</small></p>
      </div>
    `;
  } catch (e) {
    
    
    console.error("Error al obtener el clima: ", e);
    // Aqui se imprimen los mensajes de error 
    let mensaje;
    if (e.name === "AbortError") {
      // El servidor tardó demasiado y AbortController canceló la petición.
      mensaje =
        "El clima está tardando demasiado en responder. Intenta de nuevo en unos segundos.";
    } else if (e instanceof TypeError) {
      // Falló la conexión misma: sin red, DNS, o bloqueo por CORS.
      mensaje =
        "No hay conexión con el servicio de clima (revisa tu internet o inténtalo más tarde).";
    } else {
      // La petición llegó al servidor, pero este respondió con error
      // (por ejemplo, un status 4xx/5xx).
      mensaje = `El servicio de clima respondió con un error: ${e.message}`;
    }

    climaHTML = `
      <div class="clima clima-error">
        <h3>Clima actual</h3>
        <p>⚠️ ${mensaje}</p>
      </div>
    `;
  }

  // Igual que en el inicio: el contenedor del mapa no existe todavía
  setTimeout(async () => {
    const contenedor = document.getElementById("mapa-destino");
    if (!contenedor) return;

    const { pintarMapaDestino } = await import("../components/MapaDestinos.js");
    pintarMapaDestino(contenedor, destino);
  }, 0);

  const etiqueta = ETIQUETAS[destino.tipo] ?? destino.meta;
  const ruta = `https://www.google.com/maps/dir/?api=1&destination=${destino.lat},${destino.lon}`;
  const enlaceDestino = new URL(`${BASE_PATH}/destino/${destino.id}`, window.location.origin).href;

  return `
    <nav class="miga" aria-label="Ruta de navegación">
      <a href="${BASE_PATH}/" data-link>Inicio</a>
      <span aria-hidden="true">›</span>
      <span>${destino.title}</span>
    </nav>

    <div class="ficha">
      <div class="ficha-principal">
        ${galeriaHTML(destino)}

        <span class="etiqueta-tipo" data-tipo="${destino.tipo}">${etiqueta}</span>
        <h2>${destino.title}</h2>
        <p class="ficha-texto">${destino.description}</p>

        <h3 class="titulo-mapa">Ubicación</h3>
        <div class="mapa mapa-ficha" id="mapa-destino"></div>

        ${climaHTML}
      </div>

      <aside class="ficha-lado">
        <section class="panel">
          <h3>Información</h3>
          <p><span aria-hidden="true">🕐</span> ${destino.horario}</p>
          <p><span aria-hidden="true">📍</span> ${destino.ubicacion}</p>
          <p><span aria-hidden="true">🏷️</span> ${destino.meta}</p>

          <a class="boton-panel" href="${ruta}" target="_blank" rel="noopener">Ver ruta</a>

          <button type="button" class="boton-panel secundario" id="boton-distancia"
                  data-lat="${destino.lat}" data-lon="${destino.lon}">
            ¿A qué distancia estoy?
          </button>
          <p id="distancia-aviso" class="nota-panel"></p>

          <button
            type="button"
            class="boton-panel secundario"
            data-compartir
            data-titulo="${destino.title}"
            data-texto="${destino.meta} en ${destino.ubicacion}"
            data-url="${enlaceDestino}"
          >Compartir</button>
          <p id="compartir-aviso" class="nota-panel">${
            haySoporteDeCompartir()
              ? ""
              : "Este navegador no tiene menú para compartir: se copiará al portapapeles."
          }</p>
        </section>

        <section class="panel">
          <h3>Recomendación sostenible</h3>
          <p>${destino.recomendacion}</p>
        </section>

        <section class="panel">
          <h3>Mi lista</h3>
          <label for="estado-guardado" class="sr-only">Estado</label>
          <select id="estado-guardado">
            ${ESTADOS.map((e) => `<option value="${e}">${e[0].toUpperCase() + e.slice(1)}</option>`).join("")}
          </select>
          <button type="button" class="boton-panel" id="boton-guardar"
                  data-destino="${destino.title}">Agregar a mi lista</button>
          <p id="guardado-aviso" class="nota-panel"></p>
        </section>
      </aside>
    </div>
  `;

}

// Traduce el código numérico de Open-Meteo a una descripción legible
function describirClima(code) {
  const condiciones = {
    0: "Despejado",
    1: "Mayormente despejado",
    2: "Parcialmente nublado",
    3: "Nublado",
    45: "Niebla",
    48: "Niebla con escarcha",
    51: "Llovizna ligera",
    53: "Llovizna moderada",
    55: "Llovizna intensa",
    61: "Lluvia ligera",
    63: "Lluvia moderada",
    65: "Lluvia intensa",
    80: "Chubascos ligeros",
    81: "Chubascos moderados",
    82: "Chubascos fuertes",
    95: "Tormenta eléctrica",
  };
  return condiciones[code] ?? "Condición no disponible";
}
