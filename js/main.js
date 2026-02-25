function enviarReserva() {
  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const fecha = document.getElementById("fecha").value;
  const personas = Number(document.getElementById("personas").value);
  const mensaje = document.getElementById("mensajeReserva");
  const telefonoValido = /^[0-9]{7,15}$/.test(telefono);
  const hoy = new Date();

  hoy.setHours(0, 0, 0, 0);

  const fechaReserva = new Date(`${fecha}T00:00:00`);

  if (!nombre || !telefono || !fecha || !personas) {
    alert("Completa todos los campos para reservar.");
    mensaje.textContent = "Faltan datos en el formulario.";
    mensaje.style.color = "#dc3545";
    return;
  }

  if (!telefonoValido) {
    alert("Ingresa un teléfono válido de 7 a 15 dígitos.");
    mensaje.textContent = "El teléfono debe contener solo números (7-15 dígitos).";
    mensaje.style.color = "#dc3545";
    return;
  }

  if (fechaReserva < hoy) {
    alert("Selecciona una fecha actual o futura para la reserva.");
    mensaje.textContent = "La fecha de reserva no puede ser anterior a hoy.";
    mensaje.style.color = "#dc3545";
    return;
  }

  const fechaFormateada = fechaReserva.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  alert("Reserva enviada con éxito.");

  mensaje.textContent = `${nombre}, tu mesa para ${personas} personas fue registrada para el ${fechaFormateada}.`;
  mensaje.style.color = "#198754";

  document.getElementById("reservaForm").reset();
}
