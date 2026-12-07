// Page interactions: language switch, theme toggle, footer year and avatar fallback.
(function () {
  var root = document.documentElement;
  var langButtons = document.querySelectorAll("[data-set-lang]");

  function setLang(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "pt" ? "pt-BR" : "en");
    document.title = lang === "pt"
      ? "Gabriel de Vasconcelos - Engenheiro de Software"
      : "Gabriel de Vasconcelos - Software Engineer";
    langButtons.forEach(function (button) {
      var isActive = button.getAttribute("data-set-lang") === lang;
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setLang(button.getAttribute("data-set-lang"));
    });
  });

  setLang(root.getAttribute("data-lang") || "pt");

  var themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  var year = document.getElementById("ano");
  if (year) year.textContent = new Date().getFullYear();

  // Hide the avatar if the image fails to load (it may have failed before this script ran).
  var avatar = document.querySelector("#photo img");
  if (avatar) {
    var hideAvatar = function () { avatar.parentNode.classList.add("no-img"); };
    if (avatar.complete && avatar.naturalWidth === 0) hideAvatar();
    else avatar.addEventListener("error", hideAvatar);
  }
})();
