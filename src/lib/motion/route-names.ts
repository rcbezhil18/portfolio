/** The word shown while one page gives way to the next. */
const NAMES: Record<string, string> = {
  "/": "Home",
  "/projects": "Projects",
  "/design": "Design",
  "/skills": "Skills",
  "/about": "About",
  "/resume": "Resume",
  "/contact": "Contact",
  "/certifications": "Certificates",
  "/education": "Education",
  "/gallery": "Gallery",
  "/privacy": "Privacy",
  "/terms": "Terms",
  "/cookies": "Cookies",
  "/refund-policy": "Refunds",
};

export function nameOf(href: string) {
  const path = href.split(/[?#]/)[0].replace(/(.)\/$/, "$1");
  if (path.startsWith("/projects/")) return "Case study";
  return NAMES[path] ?? "ezhil.tech";
}
