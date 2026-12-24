// Copy button next to the Email link.
(function () {
  var button = document.querySelector(".copy-email");
  if (!button) return;
  var status = button.querySelector(".copy-status");
  var timer;

  function done() {
    button.classList.add("is-copied");
    status.textContent = "Copied";
    clearTimeout(timer);
    timer = setTimeout(function () {
      button.classList.remove("is-copied");
      status.textContent = "";
    }, 1600);
  }

  button.addEventListener("click", function () {
    var email = button.getAttribute("data-copy");
    // Without clipboard access, show the address so it can be copied by hand.
    function fallback() { window.prompt("Email address:", email); }
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(done, fallback);
    else fallback();
  });
})();
