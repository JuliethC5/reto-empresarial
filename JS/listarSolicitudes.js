document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("lista-solicitudes");
  const filtroNombre = document.getElementById("filtro-nombre");
  const filtroEstado = document.getElementById("filtro-estado");

  const solicitudes = JSON.parse(localStorage.getItem("solicitudes")) || [];

  function mostrarSolicitudes(filtradas) {
    contenedor.innerHTML = "";

    if (filtradas.length === 0) {
      contenedor.innerHTML = "<p>No hay solicitudes que coincidan.</p>";
      return;
    }

    filtradas.forEach((s) => {
      const div = document.createElement("div");
      div.classList.add("solicitud-card");

      div.innerHTML = `
        <strong>${s.nombre}</strong> - <em>${s.estado.toUpperCase()}</em><br>
        <span><b>Destino:</b> ${s.destino}</span><br>
        <span><b>Fechas:</b> ${s.fechaInicio} → ${s.fechaFin}</span><br>
        <span><b>Observaciones:</b> ${s.observaciones}</span>
        <details>
          <summary>Ver historial</summary>
          <ul>
            ${s.historial.map(h => `<li>${h.estado} - ${h.fecha}</li>`).join("")}
          </ul>
        </details>
      `;

      contenedor.appendChild(div);
    });
  }

  function aplicarFiltros() {
    const nombre = filtroNombre.value.toLowerCase();
    const estado = filtroEstado.value;

    const filtradas = solicitudes.filter((s) => {
      const coincideNombre = s.nombre.toLowerCase().includes(nombre);
      const coincideEstado = !estado || s.estado === estado;
      return coincideNombre && coincideEstado;
    });

    mostrarSolicitudes(filtradas);
  }

  filtroNombre.addEventListener("input", aplicarFiltros);
  filtroEstado.addEventListener("change", aplicarFiltros);

  mostrarSolicitudes(solicitudes); // Mostrar todas al cargar
});

