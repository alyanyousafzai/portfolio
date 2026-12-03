(function () {
  window.addEventListener("DOMContentLoaded", function () {
    var year = document.querySelector("[data-year]");
    if (year) year.textContent = new Date().getFullYear();

    var form = document.querySelector("[data-contact-form]");
    if (form) {
      var nextField = form.querySelector("[data-form-next]");
      var submitButton = form.querySelector('[type="submit"]');

      form.addEventListener("submit", function () {
        if (nextField) {
          var pagePath = window.location.pathname.replace(/[^/]*$/, "");
          nextField.value = window.location.origin + pagePath + "thanks.html";
        }

        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = "Sending...";
        }
      });
    }
  });
})();
