(function () {
  window.addEventListener("DOMContentLoaded", function () {
    var year = document.querySelector("[data-year]");
    if (year) year.textContent = new Date().getFullYear();

    var form = document.querySelector("[data-contact-form]");
    if (form) {
      var submitButton = form.querySelector('[type="submit"]');

      form.addEventListener("submit", function () {
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = "Sending...";
        }
      });
    }
  });
})();
