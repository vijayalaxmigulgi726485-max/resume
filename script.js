$(document).ready(function () {
  $("nav a").hover(
    function () {
      $(this).css("color", "#00e6e6");
    },
    function () {
      $(this).css("color", "white");
    }
  );
 })