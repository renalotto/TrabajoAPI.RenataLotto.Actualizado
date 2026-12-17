// Elementos del DOM
const botonMostrarProductos = document.querySelector("#botonMostrarProductos");
const contenedor = document.querySelector("#contenedor");

// Los productos se muestran únicamente cuando el usuario hace clic en el botón
botonMostrarProductos.addEventListener("click", function () {

  fetch("verduleria.json")
    .then(function (respuesta) {
      // Si el archivo no se encuentra, forzamos el catch
      if (!respuesta.ok) {
        throw new Error("No se pudo cargar el archivo");
      }
      return respuesta.json();
    })
    .then(function (productos) {
      let tarjetas = "";

      // Una tarjeta por producto
      for (let i = 0; i < productos.length; i++) {
        tarjetas += `
          <div class='tarjeta'>
            <div class='emoji'>${productos[i].emoji}</div>
            <h3>${productos[i].nombre}</h3>
            <p class='nombre-cientifico'>${productos[i].nombre_cientifico}</p>
            <p>Origen: ${productos[i].origen}</p>
            <p>Temporada: ${productos[i].temporada}</p>
            <p class='descripcion'>${productos[i].descripcion}</p>
          </div>
        `;
      }

      contenedor.innerHTML = tarjetas;
    })
    .catch(function (error) {
      contenedor.innerHTML = `
        <div class='mensaje-error'>
          ⚠️ No se pudieron cargar los productos. Intentá nuevamente más tarde.
        </div>
      `;
      console.error(error);
    });
});