// Menú de hamburguesa para pantallas chicas y marcado del enlace actual.
// En escritorio el menú siempre está abierto, así que esto solo se nota en móvil.

const boton = document.getElementById("boton-menu");
const menu = document.getElementById("menu");

function abrir(si) {
  menu.classList.toggle("abierto", si);
  // La clase en el body enciende el velo difuminado y frena el scroll
  document.body.classList.toggle("menu-abierto", si);
  boton.setAttribute("aria-expanded", String(si));
  boton.setAttribute("aria-label", si ? "Cerrar menú" : "Abrir menú");
  boton.textContent = si ? "✕" : "☰";
}

// Marca en qué pantalla estamos. Se compara sin la diagonal final porque la
// dirección del inicio puede venir con ella o sin ella.
function marcarActivo() {
  const actual = location.pathname.replace(/\/+$/, "");

  menu.querySelectorAll("nav a").forEach((enlace) => {
    const suyo = new URL(enlace.href).pathname.replace(/\/+$/, "");
    const activo = suyo === actual;
    enlace.classList.toggle("activo", activo);
    if (activo) enlace.setAttribute("aria-current", "page");
    else enlace.removeAttribute("aria-current");
  });
}

if (boton && menu) {
  boton.addEventListener("click", () => {
    abrir(!menu.classList.contains("abierto"));
  });

  // Al elegir una pantalla el menú se cierra solo
  menu.addEventListener("click", (evento) => {
    if (evento.target.closest("nav a")) abrir(false);
  });

  // Tocar el velo también cierra
  document.getElementById("menu-fondo")?.addEventListener("click", () => abrir(false));

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") abrir(false);
  });

  // El router cambia la dirección después de este clic, por eso el setTimeout
  document.addEventListener("click", (evento) => {
    if (evento.target.closest("[data-link]")) setTimeout(marcarActivo, 0);
  });

  window.addEventListener("popstate", marcarActivo);

  marcarActivo();
}
