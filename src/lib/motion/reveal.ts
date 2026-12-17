/**
 * One IntersectionObserver for the whole site. It only marks an element as seen;
 * the movement itself is CSS, so nothing runs on the main thread while scrolling.
 */
let io: IntersectionObserver | null = null;

/** Give each word its line number, so headings rise line by line. */
function numberLines(el: Element) {
  const words = Array.from(el.querySelectorAll<HTMLElement>(".w"));
  const tops = words.map((w) => w.offsetTop);
  let line = -1;
  let last = -Infinity;
  words.forEach((w, i) => {
    if (tops[i] > last + 4) {
      line += 1;
      last = tops[i];
    }
    w.style.setProperty("--l", String(line));
  });
}

export function observeReveal(el: Element): () => void {
  if (typeof IntersectionObserver === "undefined") {
    el.setAttribute("data-in", "");
    return () => {};
  }
  io ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.target.classList.contains("rise")) numberLines(entry.target);
        entry.target.setAttribute("data-in", "");
        io?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -9% 0px", threshold: 0.04 }
  );
  io.observe(el);
  return () => io?.unobserve(el);
}
