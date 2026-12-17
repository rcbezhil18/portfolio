/** Stops on the education path that are not schools. Dates are the ones printed on each certificate. */
export interface Milestone {
  /** Year and month, and the day when a month has two: "2026-06", "2026-09-15". */
  at: string;
  when: string;
  title: string;
  place?: string;
  text: string;
  image?: string;
  alt?: string;
  href?: string;
  link?: string;
  /** Still to come. */
  ahead?: boolean;
}

export const MILESTONES: Milestone[] = [
  {
    at: "2025-07",
    when: "Jul to Oct 2025",
    title: "Programming in Java, 83%",
    place: "NPTEL, IIT Kharagpur",
    text: "A twelve-week national course, finished with Elite Silver.",
    image: "/certificates/nptel-java-silver.webp",
    alt: "NPTEL certificate for Programming in Java, Elite Silver, 83%",
    href: "/certifications",
    link: "All certificates",
  },
  {
    at: "2026-06",
    when: "5 to 25 Jun 2026",
    title: "Full-stack intern at AJ Solutions",
    place: "Sivakasi, Tamil Nadu",
    text: "Three weeks building ExamSeat: seating, fee checks and printed charts for exam halls.",
    image: "/evidence/aj-solutions-internship.webp",
    alt: "Certificate of internship completion from AJ Solutions",
    href: "/projects/examseat-internship",
    link: "See what was built",
  },
  {
    at: "2026-07",
    when: "July 2026",
    title: "First place, Cipher Carnival CTF",
    place: "Ramco Institute of Technology",
    text: "A capture-the-flag security contest, won with team Archway_Attackers.",
    image: "/evidence/ctf-1st-prize-cert.webp",
    alt: "First place certificate from the Cipher Carnival capture-the-flag contest",
    href: "/gallery",
    link: "More in the gallery",
  },
  {
    at: "2026-09-15",
    when: "15 Sep 2026",
    title: "First place, RIT Project Expo",
    place: "Ramco Institute of Technology, with the Computer Society of India",
    text: "Won with Medflix, an online pharmacy where a pharmacist approves every scanned prescription.",
    image: "/evidence/rit-project-expo-first-place.webp",
    alt: "Certificate of appreciation for first place in the Project Expo, 15 September 2026",
    href: "/projects/medflix",
    link: "See Medflix",
  },
  {
    at: "2026-09-24",
    when: "24 to 25 Sep 2026",
    title: "Hack the Horizon 2.0",
    place: "KPR Institute of Engineering and Technology",
    text: "A 24-hour hackathon with the IEEE Computational Intelligence Society, where Signify was shown.",
    image: "/evidence/hack-the-horizon-2.webp",
    alt: "Hack the Horizon 24 Hour Hackathon 2.0 certificate",
    href: "/projects/signify",
    link: "See Signify",
  },
  {
    at: "2028-05",
    when: "2028",
    title: "Graduation",
    text: "Until then: open to software engineering roles, internships and freelance builds.",
    ahead: true,
  },
];
