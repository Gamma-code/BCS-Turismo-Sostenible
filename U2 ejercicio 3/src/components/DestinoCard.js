import { slugify } from "../utils/slugify.js";
import { BASE_PATH } from "../config.js";

const ETIQUETAS = {
  natural: "Natural",
  historico: "Histórico",
  recreativo: "Recreativo",
  sostenible: "Sostenible",
};

// La foto lleva width y height para que el navegador reserve el espacio antes
// de descargarla. Sin eso la tarjeta crece al cargar y vuelve el CLS.
function portadaHTML(destino) {
  const titulo = `<h3 class="card-titulo">${destino.title}</h3>`;

  if (!destino.foto) {
    return `
      <div class="card-portada card-portada-vacia">
        <img class="card-logo" src="${encodeURI(`${BASE_PATH}/iconos/manifest-icon-192.maskable.png`)}"
             alt="" width="64" height="64" loading="lazy" decoding="async" />
        ${titulo}
      </div>`;
  }

  return `
    <div class="card-portada">
      <img class="card-foto"
           src="${encodeURI(`${BASE_PATH}/img/${destino.foto}.webp`)}"
           alt="${destino.title}"
           width="1000" height="667" loading="lazy" decoding="async" />
      ${titulo}
    </div>`;
}

export default function DestinoCard(destino) {
  const slug = slugify(destino.title);
  const categoria = slugify(destino.meta);
  const etiqueta = ETIQUETAS[destino.tipo] ?? destino.meta;

  return `
    <article class="card" data-slug="${slug}" data-categoria="${categoria}" data-tipo="${destino.tipo}">
      ${portadaHTML(destino)}

      <div class="card-cuerpo">
        <p class="card-lugar">${destino.ubicacion}</p>
        <p class="card-texto">${destino.description}</p>
      </div>

      <div class="card-pie">
        <span class="etiqueta-tipo" data-tipo="${destino.tipo}">${etiqueta}</span>
        <a href="${BASE_PATH}/destino/${destino.id}" data-link>Ver más ›</a>
      </div>
    </article>
  `;
}
