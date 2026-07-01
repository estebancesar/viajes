$(document).ready(function () {
  const tooltipTriggerList = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]'
  );

  tooltipTriggerList.forEach((tooltipTriggerEl) => {
    new bootstrap.Tooltip(tooltipTriggerEl);
  });

  $("form").on("submit", function (event) {
    event.preventDefault();
    alert("Mensaje enviado correctamente");
    this.reset();
  });
});