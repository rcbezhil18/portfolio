import type { Project } from "./curated-v1-seed";

/**
 * How each project is presented. Colours are sampled from its own screenshot;
 * `detail` is the part of the 1280x800 screenshot that shows its lettering.
 */
export interface ProjectVisual {
  name: string;
  line: string;
  /** Deep field behind the picture, always paired with ivory text. */
  field: string;
  swatches: { name: string; hex: string }[];
  detail: { x: number; y: number; w: number; h: number };
  colourNote: string;
  typeNote: string;
}

export const PROJECT_VISUALS: Record<string, ProjectVisual> = {
  "alamaari-interiors": {
    name: "Alamaari Interiors",
    line: "Website and cost estimate for a modular kitchen and interiors company",
    field: "#3f0f22",
    swatches: [
      { name: "Burgundy", hex: "#752c4e" },
      { name: "Wine", hex: "#491423" },
      { name: "Walnut", hex: "#8f715a" },
      { name: "Stone", hex: "#e1d2c3" },
      { name: "Plaster", hex: "#fbf7f4" },
    ],
    detail: { x: 24, y: 172, w: 470, h: 322 },
    colourNote: "Burgundy belongs to the brand. Everything else is taken from wood, stone and plaster, so the room photographs stay in front.",
    typeNote: "A sturdy serif for the headings and a light sans for the details.",
  },
  medflix: {
    name: "Medflix",
    line: "Online pharmacy where a pharmacist approves every scanned prescription",
    field: "#43202a",
    swatches: [
      { name: "Claret", hex: "#6b2d3c" },
      { name: "Rose", hex: "#7e4854" },
      { name: "Ink", hex: "#1c1916" },
      { name: "Linen", hex: "#f4efe6" },
      { name: "Cream", hex: "#fffcf7" },
    ],
    detail: { x: 14, y: 164, w: 520, h: 240 },
    colourNote: "Warm linen in place of hospital white. Claret is kept for the actions that matter: register, verify, pay.",
    typeNote: "A bold serif for the headings, like the sign over an old pharmacy.",
  },
  signify: {
    name: "Signify",
    line: "Sign language interpreter that runs inside the browser, even offline",
    field: "#0c2416",
    swatches: [
      { name: "Signal", hex: "#1bc458" },
      { name: "Moss", hex: "#144224" },
      { name: "Panel", hex: "#1a1a1a" },
      { name: "Black", hex: "#000000" },
      { name: "White", hex: "#f9f9f9" },
    ],
    detail: { x: 296, y: 76, w: 470, h: 132 },
    colourNote: "Black keeps the camera view as the brightest thing on screen. Green means one thing only: live and ready.",
    typeNote: "One rounded sans, large enough to read from a distance.",
  },
  "annapoorna-mithai": {
    name: "Annapoorna Mithai",
    line: "Online shop for a traditional sweet maker, with Shopify and WhatsApp",
    field: "#43120f",
    swatches: [
      { name: "Maroon", hex: "#8b1a1a" },
      { name: "Plum", hex: "#2f0609" },
      { name: "Ghee", hex: "#e1d4b7" },
      { name: "Saffron milk", hex: "#f8f2e6" },
      { name: "Sugar", hex: "#fbf8f2" },
    ],
    detail: { x: 158, y: 232, w: 480, h: 222 },
    colourNote: "Maroon and gold, like a festival sweet box, on a pale background so the food stands out.",
    typeNote: "Serif names for the sweets, plain numerals for the price, and one clear button.",
  },
  "faces-analytics": {
    name: "FACES",
    line: "Anonymous course feedback and accreditation reports for a college",
    field: "#14263f",
    swatches: [
      { name: "Navy", hex: "#1b365d" },
      { name: "Blue", hex: "#2f5fc4" },
      { name: "Slate", hex: "#c5cbd2" },
      { name: "Mist", hex: "#eaeef3" },
      { name: "White", hex: "#ffffff" },
    ],
    detail: { x: 20, y: 440, w: 700, h: 124 },
    colourNote: "Navy and mist, close to official stationery, because students need to trust that their feedback is anonymous.",
    typeNote: "One serif throughout, so the screens and the printed reports match.",
  },
  "examseat-internship": {
    name: "ExamSeat",
    line: "Exam hall seating, fee checks and hall tickets, built during an internship",
    field: "#0f1a33",
    swatches: [
      { name: "Blue", hex: "#155dfc" },
      { name: "Pass green", hex: "#0a9a72" },
      { name: "Midnight", hex: "#0f172b" },
      { name: "Panel", hex: "#2b3246" },
      { name: "Indigo", hex: "#211548" },
    ],
    detail: { x: 168, y: 228, w: 440, h: 338 },
    colourNote: "Dark blue, for checking a timetable the night before. Green marks the next step.",
    typeNote: "A plain sans with wide line spacing, easy to read in a hurry.",
  },
  "crackers-falls": {
    name: "Crackers Falls",
    line: "Online catalogue and billing for a fireworks seller in Sivakasi",
    field: "#3b1c0c",
    swatches: [
      { name: "Spark", hex: "#f97316" },
      { name: "Gold", hex: "#e4bd66" },
      { name: "Ember", hex: "#7c4821" },
      { name: "Smoke", hex: "#26170b" },
      { name: "Night", hex: "#080502" },
    ],
    detail: { x: 240, y: 500, w: 800, h: 92 },
    colourNote: "Dark like a night sky, with orange and gold kept for the buttons that matter.",
    typeNote: "Heavy serif headings over the photographs, like a festival banner.",
  },
  "amirtham-doc": {
    name: "Amirtham",
    line: "Website for a document writing and registration office in Coimbatore",
    field: "#1b3158",
    swatches: [
      { name: "Registry navy", hex: "#0d172e" },
      { name: "Maroon", hex: "#781827" },
      { name: "Seal gold", hex: "#e7b551" },
      { name: "Enquiry green", hex: "#03a14a" },
      { name: "Paper", hex: "#fdfcfa" },
    ],
    detail: { x: 70, y: 272, w: 800, h: 152 },
    colourNote: "Navy and gold come from the seal, maroon from the logo. Green appears on one thing, the WhatsApp button.",
    typeNote: "A classical serif, close to the printing on a deed, with a plain sans for the details.",
  },
  "rbk-agencies": {
    name: "RBK Agencies",
    line: "Online ordering for a fireworks agency in Sivakasi",
    field: "#4f1214",
    swatches: [
      { name: "Wrapper red", hex: "#7a1e1e" },
      { name: "Spark", hex: "#d9822b" },
      { name: "Brick", hex: "#9e635e" },
      { name: "Sand", hex: "#f3e7db" },
      { name: "Ivory", hex: "#f9f3eb" },
    ],
    detail: { x: 380, y: 176, w: 520, h: 100 },
    colourNote: "A light background, with the red and orange printed on a cracker box.",
    typeNote: "Round, heavy capitals for the name, so it still reads on a small phone in bright sun.",
  },
};

/** Client sites that have no case study. They appear on the Design page only. */
export const DESIGN_ONLY: { id: string; image: string; liveUrl: string }[] = [
  { id: "amirtham-doc", image: "/projects/amirtham-doc.webp", liveUrl: "https://amirthamdoc.in" },
  { id: "rbk-agencies", image: "/projects/rbk-agencies.webp", liveUrl: "https://rbksivakasi.in" },
];

/** A "Code" button needs a repository; most projects only have the profile address. */
export const hasRepo = (url?: string) => /^https:\/\/github\.com\/[^/]+\/[^/]+/.test(url ?? "");

const splitTitle = (title: string) => title.split(/\s+:\s+/);

/** Works for projects added later in the admin panel too. */
export function visualOf(project: Pick<Project, "id" | "title" | "description">): ProjectVisual {
  const known = PROJECT_VISUALS[project.id];
  if (known) return known;
  const [name, line] = splitTitle(project.title);
  return {
    name,
    line: line || project.description,
    field: "#1e1036",
    swatches: [],
    detail: { x: 0, y: 0, w: 1280, h: 800 },
    colourNote: "",
    typeNote: "",
  };
}

/** The admin panel may still hold the old PNG paths; the site serves small WebP files. */
export function shotOf(src: string | undefined): { src: string; srcSet?: string } {
  const match = /^\/projects\/([\w-]+)\.(png|webp)$/.exec(src || "");
  if (match && PROJECT_VISUALS[match[1]]) {
    const base = `/projects/${match[1]}`;
    return { src: `${base}.webp`, srcSet: `${base}-360.webp 360w, ${base}-720.webp 720w, ${base}.webp 1280w` };
  }
  return { src: (src || "").replace(/^\/images\/ezhilarasan-portrait\.jpg$/, "/images/ezhilarasan-portrait.webp") };
}
