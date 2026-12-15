(function () {
  try {
    var root = document.documentElement;
    var saved = localStorage.getItem("ezhil-theme");
    var isLight = saved === "light";
    root.classList.toggle("light-theme", isLight);
    root.classList.toggle("dark", !isLight);
  } catch {}
})();
