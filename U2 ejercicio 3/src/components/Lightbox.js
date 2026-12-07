// Visor de fotos: al hacer clic en una foto de la galería se abre en grande,
// con flechas y teclado. Funciona por delegación, así que sigue sirviendo
// aunque el router vuelva a pintar la vista.

let visor = null;
let fotos = [];
let indice = 0;

function crearVisor() {
  visor = document.createElement("div");
  visor.className = "visor oculto";
  visor.setAttribute("role", "dialog");
  visor.setAttribute("aria-label", "Foto ampliada");
  visor.innerHTML = `
    <button type="button" class="visor-cerrar" aria-label="Cerrar">✕</button>
    <button type="button" class="visor-flecha visor-anterior" aria-label="Foto anterior">‹</button>
    <img class="visor-imagen" alt="" />
    <button type="button" class="visor-flecha visor-siguiente" aria-label="Foto siguiente">›</button>
    <p class="visor-contador"></p>`;
  document.body.appendChild(visor);

  visor.addEventListener("click", (evento) => {
    if (evento.target.closest(".visor-cerrar") || evento.target === visor) cerrar();
    else if (evento.target.closest(".visor-anterior")) mover(-1);
    else if (evento.target.closest(".visor-siguiente")) mover(1);
  });
}

function mostrar() {
  const foto = fotos[indice];
  visor.querySelector(".visor-imagen").src = foto.currentSrc || foto.src;
  visor.querySelector(".visor-imagen").alt = foto.alt || "";
  visor.querySelector(".visor-contador").textContent = `${indice + 1} / ${fotos.length}`;

  const varias = fotos.length > 1;
  visor.querySelector(".visor-anterior").classList.toggle("oculto", !varias);
  visor.querySelector(".visor-siguiente").classList.toggle("oculto", !varias);
}

function mover(paso) {
  indice = (indice + paso + fotos.length) % fotos.length;
  mostrar();
}

function cerrar() {
  visor.classList.add("oculto");
  document.body.classList.remove("visor-abierto");
  visor.querySelector(".visor-imagen").removeAttribute("src");
}

document.addEventListener("click", (evento) => {
  const foto = evento.target.closest(".galeria img");
  if (!foto) return;

  if (!visor) crearVisor();
  fotos = Array.from(foto.closest(".galeria").querySelectorAll("img"));
  indice = Math.max(0, fotos.indexOf(foto));
  mostrar();
  visor.classList.remove("oculto");
  document.body.classList.add("visor-abierto");
});

document.addEventListener("keydown", (evento) => {
  if (!visor || visor.classList.contains("oculto")) return;
  if (evento.key === "Escape") cerrar();
  else if (evento.key === "ArrowLeft") mover(-1);
  else if (evento.key === "ArrowRight") mover(1);
});
