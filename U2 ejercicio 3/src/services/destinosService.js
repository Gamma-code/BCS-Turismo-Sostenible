import { API_URL } from "../config.js";
import { DESTINOS } from "./destinosData.js";

const TIMEOUT_MS = 8000;

// Pide datos al backend, si tarda demasiado aborta la petición
async function pedirAlBackend(ruta) {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${API_URL}${ruta}`, {
      signal: controlador.signal,
    });

    if (!response.ok) {
      throw new Error(`El servidor respondió ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(temporizador);
  }
}

// El catálogo creció (fotos y tipo) y el backend puede seguir con la versión
// anterior hasta que se despliegue. Si lo que llega no trae "tipo", es de la
// versión vieja y nos quedamos con los datos locales, que sí están completos.
function estaAlDia(destino) {
  return Boolean(destino && destino.tipo);
}

export default class DestinosService {
  // Los destinos ya vienen dentro de la app, así que se pueden pintar al
  // instante sin esperar al backend
  obtenerLocales() {
    return DESTINOS;
  }

  // Y por detrás se comprueba si el backend trae algo distinto.
  // Es el mismo Stale-While-Revalidate que el Service Worker usa para el aviso.
  async revalidar() {
    try {
      const frescos = await pedirAlBackend("/destinos");

      if (!frescos.every(estaAlDia)) {
        console.warn("El backend trae el catálogo viejo, se quedan los locales");
        return null;
      }

      return frescos;
    } catch (error) {
      console.warn("Backend no disponible, se quedan los datos locales:", error.message);
      return null;
    }
  }

  async getAll() {
    try {
      const destinos = await pedirAlBackend("/destinos");
      return destinos.every(estaAlDia) ? destinos : DESTINOS;
    } catch (error) {
      // El plan gratuito del servidor se petatea, usamos los datos locales
      // para que la app siga funcionando en lugar de quedarse vacía
      console.warn("Backend no disponible, usando datos locales:", error.message);
      return DESTINOS;
    }
  }

  async getById(id) {
    const local = DESTINOS.find((destino) => destino.id === id) ?? null;

    try {
      const destino = await pedirAlBackend(`/destinos/${id}`);
      return estaAlDia(destino) ? destino : local;
    } catch (error) {
      console.warn("Backend no disponible, usando datos locales:", error.message);
      return local;
    }
  }
}