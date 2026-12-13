(function () {
  try {
    var root = document.documentElement;
    var savedTheme = localStorage.getItem("ezhil-theme-mode");
    var theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
    root.setAttribute("data-theme", theme);
    if (theme === "light") {
      root.classList.add("light-theme");
      root.classList.remove("dark");
    } else {
      root.classList.remove("light-theme");
      root.classList.add("dark");
    }
    var vp = window.innerWidth < 1024 ? "mobile" : "desktop";
    root.setAttribute("data-viewport", vp);
  } catch (e) {}
})();
