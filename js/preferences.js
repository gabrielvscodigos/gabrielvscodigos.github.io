// Applies the saved (or system) language and theme before the page renders.
// Must be loaded synchronously in <head> to avoid a flash of the wrong theme/language.
(function () {
  var root = document.documentElement;

  var savedLang = null;
  try { savedLang = localStorage.getItem("lang"); } catch (e) {}
  var browserIsPt = (navigator.language || "pt").toLowerCase().indexOf("pt") === 0;
  var lang = savedLang || (browserIsPt ? "pt" : "en");
  root.setAttribute("data-lang", lang);
  root.setAttribute("lang", lang === "pt" ? "pt-BR" : "en");

  var theme = null;
  try { theme = localStorage.getItem("theme"); } catch (e) {}
  if (!theme) {
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    theme = prefersDark ? "dark" : "light";
  }
  root.setAttribute("data-theme", theme);
})();
