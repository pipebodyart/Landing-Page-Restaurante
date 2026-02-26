function enviarReserva() {
  const nombreInput = document.getElementById("nombre");
  const telefonoInput = document.getElementById("telefono");
  const fechaInput = document.getElementById("fecha");
  const personasInput = document.getElementById("personas");
  const mensaje = document.getElementById("mensajeReserva");
  const botonReserva = document.getElementById("btnReserva");

  const nombre = nombreInput.value.trim();
  const telefono = telefonoInput.value.trim();
  const fecha = fechaInput.value;
  const personas = Number(personasInput.value);
  const telefonoValido = /^[0-9]{7,15}$/.test(telefono);
  const hoy = new Date();

  hoy.setHours(0, 0, 0, 0);

  const fechaReserva = new Date(`${fecha}T00:00:00`);
  const fields = [nombreInput, telefonoInput, fechaInput, personasInput];

  function setFieldState(input, state) {
    const wrapper = input.closest(".reserva-field");

    if (!wrapper) return;

    wrapper.classList.remove("field-valid", "field-invalid");
    input.setAttribute("aria-invalid", "false");

    if (state === "invalid") {
      wrapper.classList.add("field-invalid");
      input.setAttribute("aria-invalid", "true");
    }

    if (state === "valid") {
      wrapper.classList.add("field-valid");
    }
  }

  function setMessage(text, type) {
    mensaje.classList.remove("mensaje-error", "mensaje-ok");
    mensaje.textContent = text;

    if (type === "error") {
      mensaje.classList.add("mensaje-error");
    }

    if (type === "ok") {
      mensaje.classList.add("mensaje-ok");
    }
  }

  function setLoadingState(isLoading) {
    botonReserva.classList.toggle("is-loading", isLoading);
    botonReserva.disabled = isLoading;
    botonReserva.setAttribute("aria-busy", String(isLoading));

    fields.forEach((input) => {
      input.disabled = isLoading;
    });
  }

  fields.forEach((input) => setFieldState(input, "neutral"));

  if (!nombre || !telefono || !fecha || !personas) {
    setMessage("Faltan datos en el formulario.", "error");
    fields.forEach((input) => {
      if (!input.value.trim()) setFieldState(input, "invalid");
    });
    return;
  }

  if (nombre.length < 3) {
    setFieldState(nombreInput, "invalid");
    setMessage("El nombre debe tener al menos 3 caracteres.", "error");
    return;
  }

  if (!telefonoValido) {
    setFieldState(telefonoInput, "invalid");
    setMessage("El telefono debe contener solo numeros (7-15 digitos).", "error");
    return;
  }

  if (fechaReserva < hoy) {
    setFieldState(fechaInput, "invalid");
    setMessage("La fecha de reserva no puede ser anterior a hoy.", "error");
    return;
  }

  if (personas < 1 || personas > 20) {
    setFieldState(personasInput, "invalid");
    setMessage("Selecciona entre 1 y 20 personas para la reserva.", "error");
    return;
  }

  const fechaFormateada = fechaReserva.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  setLoadingState(true);
  setMessage("Procesando tu reserva...", "ok");

  window.setTimeout(() => {
    setLoadingState(false);
    fields.forEach((input) => setFieldState(input, "valid"));
    setMessage(`${nombre}, tu mesa para ${personas} personas fue registrada para el ${fechaFormateada}.`, "ok");
    document.getElementById("reservaForm").reset();
  }, 900);
}

document.addEventListener("DOMContentLoaded", () => {
  const inputs = document.querySelectorAll("#reservaForm .form-control");

  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      const wrapper = input.closest(".reserva-field");
      if (wrapper) {
        wrapper.classList.remove("field-invalid");
      }
      input.setAttribute("aria-invalid", "false");
    });
  });
});
