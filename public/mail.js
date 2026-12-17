/* El icono de la carta abre directamente un correo nuevo para odrecords.ve@gmail.com */
document.querySelectorAll("a.js-mail").forEach((a) => {
  a.addEventListener("click", (e) => {
    const movil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (movil) return; // en el teléfono se abre la app de correo
    e.preventDefault();
    window.open("https://mail.google.com/mail/?view=cm&fs=1&to=odrecords.ve%40gmail.com", "_blank", "noopener");
  });
});
