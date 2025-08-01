function guardarSolicitud(solicitud) {
  const solicitudes = JSON.parse(localStorage.getItem("solicitudes")) || [];
  solicitudes.push(solicitud);
  localStorage.setItem("solicitudes", JSON.stringify(solicitudes));
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const solicitud = {
        id: Date.now(),
        nombre: document.getElementById("nombre").value,
        fechaInicio: document.getElementById("fecha-inicio").value,
        fechaFin: document.getElementById("fecha-fin").value,
        destino: document.getElementById("destino").value,
        observaciones: document.getElementById("observaciones").value,
        estado: document.getElementById("estado").value,
        historial: [
          {
            estado: document.getElementById("estado").value,
            fecha: new Date().toLocaleString()
          }
        ],
        archivos: [] // puedes simular la carga de archivos aquí
      };

      guardarSolicitud(solicitud);
      alert("Solicitud guardada con éxito");
      this.reset();
    });
  }
});
