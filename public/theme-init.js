(function () {
  try {
    var root = document.documentElement;
    var savedTheme = localStorage.getItem("ezhil-v21-theme");
    var theme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";
    root.setAttribute("data-theme", theme);
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light-theme");
    } else {
      root.classList.add("light-theme");
      root.classList.remove("dark");
    }
    var vp = window.innerWidth < 1024 ? "mobile" : "desktop";
    root.setAttribute("data-viewport", vp);
  } catch {}
})();
