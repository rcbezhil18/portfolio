(function () {
  var root = document.documentElement;
  try {
    var isLight = localStorage.getItem("ezhil-theme") === "light";
    root.classList.toggle("light-theme", isLight);
    root.classList.toggle("dark", !isLight);
  } catch (e) {}
  try {
    if (sessionStorage.getItem("ezhil-curtain")) root.dataset.visit = "again";
  } catch (e) {}
  // Every opening of the curtain gets the next stage light (see lib/motion/light.ts).
  var light = 0;
  try {
    light = ((Number(localStorage.getItem("ezhil-light")) || 0) + 1) % 7;
    localStorage.setItem("ezhil-light", String(light));
  } catch (e) {}
  root.dataset.light = String(light);
  // Reveals are hidden only when they can also be shown again.
  if (window.matchMedia && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("motion");
    root.dataset.stage = "closed";
  }
  // If the page scripts never arrive, take the curtain away.
  setTimeout(function () {
    if (!root.dataset.curtainReady) {
      root.classList.add("curtain-bail");
      root.dataset.stage = "open";
    }
  }, 9000);
})();
