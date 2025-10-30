// scripts/theme.js
(function () {
  var body = document.body;
  var saved = localStorage.getItem("theme"); // "light" | "dark" | null
  var theme = saved === "dark" ? "dark" : "light";

  function applyTheme(t) {
    body.setAttribute("data-theme", t);
    localStorage.setItem("theme", t);
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.textContent = (t === "dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(theme);
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var current = body.getAttribute("data-theme") || "light";
        applyTheme(current === "light" ? "dark" : "light");
      });
    }
  });
})();
