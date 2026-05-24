// Edita este arreglo para cambiar, agregar o quitar evidencias.
// Las imagenes deben guardarse dentro de la carpeta "img".
const evidencias = [
  {
    imagen: "img/evidencia1.jpg",
    titulo: "Guia de referencia rapida sobre finanzas",
    descripcion: "En esta evidencia se muestra el avance inicial del curso Finanzas para profesionales no financieros, donde se reviso la guia de referencia rapida sobre finanzas. En esta seccion se presentan conceptos basicos como la ecuacion contable, los ingresos, los costos, las ganancias y la importancia de los estados financieros para comprender mejor la situacion economica de una organizacion.",
    fecha: "Evidencia 1"
  },
  {
    imagen: "img/evidencia2.jpg",
    titulo: "Diapositivas de la sesion del Modulo 1",
    descripcion: "En esta evidencia se muestra la finalizacion de las diapositivas correspondientes al Modulo 1 del curso Finanzas para profesionales no financieros. En esta seccion se reforzaron temas como la introduccion al curso, los pilares basicos de la contabilidad, los principios financieros, los estados financieros y la practica contable.",
    fecha: "Evidencia 2"
  },
  {
    imagen: "img/evidencia3.jpg",
    titulo: "Cuestionario del Modulo 1",
    descripcion: "En esta evidencia se muestra la realizacion del cuestionario correspondiente al Modulo 1 del curso Finanzas para profesionales no financieros. En esta actividad se evaluaron los conocimientos adquiridos sobre la ecuacion contable, la ecuacion financiera, los pilares basicos de la contabilidad, los estados financieros y las Normas de Informacion Financiera. El resultado obtenido fue del 80%, cumpliendo con el puntaje minimo requerido para aprobar.",
    fecha: "Evidencia 3"
  },
  {
    imagen: "img/evidencia4.jpg",
    titulo: "Diapositivas de la sesion del Modulo 2",
    descripcion: "En esta evidencia se muestra la finalizacion de las diapositivas correspondientes al Modulo 2 del curso Finanzas para profesionales no financieros. En esta seccion se trabajaron temas relacionados con la determinacion de costos, la asignacion de costos, el analisis del punto de equilibrio y la fijacion de precios, fortaleciendo la comprension sobre como las empresas calculan y controlan sus costos.",
    fecha: "Evidencia 4"
  },
  {
    imagen: "img/evidencia5.jpg",
    titulo: "Cuestionario del Modulo 2",
    descripcion: "En esta evidencia se muestra la realizacion del cuestionario correspondiente al Modulo 2 del curso Finanzas para profesionales no financieros. En esta actividad se evaluaron los conocimientos adquiridos sobre la determinacion de costos, la asignacion de costos, el analisis del punto de equilibrio y la fijacion de precios. El resultado obtenido fue del 80%, cumpliendo con el puntaje minimo requerido para aprobar.",
    fecha: "Evidencia 5"
  },
  {
    imagen: "img/evidencia6.jpg",
    titulo: "Diapositivas de la sesion del Modulo 3",
    descripcion: "En esta evidencia se muestra la finalizacion de las diapositivas correspondientes al Modulo 3 del curso Finanzas para profesionales no financieros. En esta seccion se trabajaron temas relacionados con los indices financieros, como los indices de liquidez, activos, rentabilidad, deuda, la piramide de DuPont, las ganancias y los dividendos, permitiendo analizar mejor la situacion financiera de una organizacion.",
    fecha: "Evidencia 6"
  },
  {
    imagen: "img/evidencia7.jpg",
    titulo: "Cuestionario del Modulo 3",
    descripcion: "En esta evidencia se muestra la realizacion del cuestionario correspondiente al Modulo 3 del curso Finanzas para profesionales no financieros. En esta actividad se evaluaron los conocimientos adquiridos sobre los indices financieros, incluyendo los indices de liquidez, rentabilidad, deuda, la piramide de DuPont, las ganancias y los dividendos. El resultado obtenido fue de 85,71%, cumpliendo con el puntaje minimo requerido para aprobar.",
    fecha: "Evidencia 7"
  },
  {
    imagen: "img/evidencia8.jpg",
    titulo: "Diapositivas de la sesion del Modulo 4",
    descripcion: "En esta evidencia se muestra la finalizacion de las diapositivas correspondientes al Modulo 4 del curso Finanzas para profesionales no financieros. En esta seccion se trabajaron temas relacionados con la valoracion financiera, incluyendo los metodos de mercado, los metodos multiplos, el valor presente neto, la tasa interna de retorno y las tasas de descuento, permitiendo comprender mejor como se evalua el valor economico de una empresa o proyecto.",
    fecha: "Evidencia 8"
  },
  {
    imagen: "img/evidencia9.jpg",
    titulo: "Cuestionario del Modulo 4",
    descripcion: "En esta evidencia se muestra la realizacion del cuestionario correspondiente al Modulo 4 del curso Finanzas para profesionales no financieros. En esta actividad se evaluaron los conocimientos adquiridos sobre valoracion financiera, metodos de mercado, metodos de valoracion, valor presente neto, tasa interna de retorno y tasas de descuento. El resultado obtenido fue del 100%, demostrando una comprension completa de los temas trabajados en el modulo.",
    fecha: "Evidencia 9"
  },
  {
    imagen: "img/evidencia10.jpg",
    titulo: "Resumen del curso",
    descripcion: "En esta evidencia se muestra la revision del resumen final del curso Finanzas para profesionales no financieros. En esta seccion se confirma la finalizacion de los contenidos principales del curso, destacando los conocimientos adquiridos sobre finanzas, contabilidad, costos, indices financieros y valoracion, como parte del proceso de formacion profesional.",
    fecha: "Evidencia 10"
  },
  {
    imagen: "img/evidencia11.jpg",
    titulo: "Finalizacion de la encuesta del curso",
    descripcion: "En esta evidencia se muestra la finalizacion de la encuesta del curso Finanzas para profesionales no financieros. Esta actividad permitio cerrar el proceso de formacion, despues de completar los modulos, cuestionarios y actividades correspondientes, dejando evidencia del avance y cumplimiento total del curso.",
    fecha: "Evidencia 11"
  },
  {
    imagen: "img/evidencia12.jpg",
    titulo: "Curso completado en la plataforma",
    descripcion: "En esta evidencia se muestra el panel principal de Coursera, donde aparece mi nombre, Jesus Fernando Alvarez Alvarez, y el curso Finanzas para profesionales no financieros marcado como completado. Esta captura permite comprobar que el proceso de formacion fue finalizado correctamente y que solo queda pendiente el acceso o la generacion del certificado correspondiente.",
    fecha: "Evidencia 12"
  }
];

const contenedorEvidencias = document.querySelector("#evidenceGrid");
const modal = document.querySelector("#imageModal");
const imageViewer = document.querySelector("#imageViewer");
const modalImage = document.querySelector("#modalImage");
const modalClose = document.querySelector(".modal-close");
const zoomIn = document.querySelector("#zoomIn");
const zoomOut = document.querySelector("#zoomOut");
const zoomReset = document.querySelector("#zoomReset");
const zoomLevel = document.querySelector("#zoomLevel");

let zoomActual = 1;
const zoomMinimo = 0.5;
const zoomMaximo = 3;
const pasoZoom = 0.25;

// Crea automaticamente una tarjeta por cada elemento del arreglo.
function mostrarEvidencias() {
  const tarjetas = evidencias.map((evidencia) => {
    return `
      <article class="evidence-card">
        <a class="evidence-link" href="${evidencia.imagen}" data-title="${evidencia.titulo}" title="Abrir imagen completa">
          <img
            class="evidence-image"
            src="${evidencia.imagen}"
            alt="${evidencia.titulo}"
            loading="lazy"
          >
        </a>
        <div class="evidence-content">
          <span class="evidence-date">${evidencia.fecha}</span>
          <h3>${evidencia.titulo}</h3>
          <p>${evidencia.descripcion}</p>
        </div>
      </article>
    `;
  });

  contenedorEvidencias.innerHTML = tarjetas.join("");
}

mostrarEvidencias();

function abrirModal(imagen, titulo) {
  cambiarZoom(1);
  modalImage.src = imagen;
  modalImage.alt = titulo;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function cerrarModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalImage.src = "";
  modalImage.alt = "";
}

function cambiarZoom(nuevoZoom) {
  zoomActual = Math.min(Math.max(nuevoZoom, zoomMinimo), zoomMaximo);
  modalImage.style.transform = `scale(${zoomActual})`;
  zoomLevel.textContent = `${Math.round(zoomActual * 100)}%`;
}

contenedorEvidencias.addEventListener("click", (event) => {
  const enlace = event.target.closest(".evidence-link");

  if (!enlace) {
    return;
  }

  event.preventDefault();
  abrirModal(enlace.href, enlace.dataset.title);
});

modalClose.addEventListener("click", cerrarModal);
zoomIn.addEventListener("click", () => cambiarZoom(zoomActual + pasoZoom));
zoomOut.addEventListener("click", () => cambiarZoom(zoomActual - pasoZoom));
zoomReset.addEventListener("click", () => cambiarZoom(1));

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    cerrarModal();
  }
});

imageViewer.addEventListener("wheel", (event) => {
  event.preventDefault();
  const direccion = event.deltaY < 0 ? pasoZoom : -pasoZoom;
  cambiarZoom(zoomActual + direccion);
});

modalImage.addEventListener("click", () => {
  cambiarZoom(zoomActual === 1 ? 1.75 : 1);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    cerrarModal();
  }

  if (!modal.classList.contains("is-open")) {
    return;
  }

  if (event.key === "+") {
    cambiarZoom(zoomActual + pasoZoom);
  }

  if (event.key === "-") {
    cambiarZoom(zoomActual - pasoZoom);
  }
});
