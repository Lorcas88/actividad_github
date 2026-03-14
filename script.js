$(document).ready(function () {
  // Adding a fourth element
  $("#lista").append("<li>Elemento 4</li>");

  // Change color
  $("#lista").css("color", "blue");

  // Event to toggle the list
  $("#toggle-lista").click(function () {
    $("#lista").toggle();

    if ($("#lista").is(":visible")) {
      $(this).text("Ocultar lista");
    } else {
      $(this).text("Mostrar lista");
    }
  });

  $("#myTable").DataTable({
    columnDefs: [
      { width: "200px", targets: 0 },
      { width: "400px", targets: 1 },
    ],
  });
});
