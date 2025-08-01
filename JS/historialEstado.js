const estadoSelect = document.getElementById("estado");
const historialDiv = document.getElementById("historial-estado");
const adjuntoContainer = document.getElementById("adjunto-container");
const historialCambios = [];

estadoSelect.addEventListener("change", () => {
  const nuevoEstado = estadoSelect.value;
  const fechaHora = new Date().toLocaleString();
  const registro = `Estado cambiado a <strong>${nuevoEstado}</strong> el ${fechaHora}`;

  historialCambios.push(registro);
  historialDiv.innerHTML = historialCambios.map(item => `<div>${item}</div>`).join("");

  // Mostrar adjunto solo si el estado es "ejecucion"
  if (nuevoEstado === "ejecucion") {
    adjuntoContainer.style.display = "block";
  } else {
    adjuntoContainer.style.display = "none";
  }
});

