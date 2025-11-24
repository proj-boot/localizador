// Actualizar hora cada segundo
function actualizarHora() {
    const ahora = new Date();
    const hora = ahora.toLocaleTimeString("es-MX");
    document.getElementById("hora").textContent = hora;
}
setInterval(actualizarHora, 1000);
actualizarHora();

// Fecha en formato largo
function actualizarFecha() {
    const fecha = new Date();
    const opciones = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById("fecha").textContent = fecha.toLocaleDateString("es-MX", opciones);
}
actualizarFecha();

// Obtener ubicación con API pública
fetch("https://ipapi.co/json/")
    .then(response => response.json())
    .then(data => {
        const ciudad = data.city || "Desconocida";
        const pais = data.country_name || "Desconocido";
        document.getElementById("ubicacion").textContent = `${ciudad}, ${pais}`;
    })
    .catch(() => {
        document.getElementById("ubicacion").textContent = "No disponible";
    });
