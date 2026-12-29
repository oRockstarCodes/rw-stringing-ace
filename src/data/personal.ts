// Content for the personal side of rwangqz.ca. Edit freely.

export const me = {
  name: "Rocky Wang",
  handle: "rwangqz",
  tagline: "Computer Engineering student at Toronto Metropolitan University.",
  intro: "Looking for engineering internships and co\u2011op roles. Graduating in 2029.",
  location: "Toronto, Ontario",
  links: [
    { label: "Email", href: "mailto:contact@rwangqz.ca" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rockywangqz/" },
    { label: "GitHub", href: "https://github.com/oRockstarCodes" },
  ],
};

export type NavItem = { label: string; href: string; external?: boolean };

// `external: true` = plain <a> link, needed for /melon-files since it's a separate (Quartz) build.
export const personalNav: NavItem[] = [
  { label: "Work", href: "/#projects" },
  { label: "Melon Files", href: "/melon-files/", external: true },
  { label: "Projects", href: "/projects" },
  { label: "Stringing", href: "/stringing" },
  { label: "About", href: "/about" },
];

// The courses in the Melon Files, read from each course's index.md in the vault at build
// time, so the home page lists a new course as soon as its folder exists.
const courseNotes = import.meta.glob<string>("../../wiki/content/*/courses/*/index.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const courses = Object.entries(courseNotes)
  .filter(([, text]) => !/^draft:\s*true\s*$/m.test(text))
  .map(([file, text]) => {
    const [, edition, slug] = file.match(/content\/([^/]+)\/courses\/([^/]+)\/index\.md$/) ?? [];
    const title = text.match(/^title:\s*"?(.+?)"?\s*$/m)?.[1] ?? slug;
    // "COE 328: Digital Systems" -> code "COE 328", name "Digital Systems"
    const [code, name] = title.includes(": ") ? title.split(/: (.+)/) : [slug.toUpperCase(), title];
    return { code, name, href: `/melon-files/${edition}/courses/${slug}/` };
  })
  .sort((a, b) => a.code.localeCompare(b.code));

export const ventures = [
  { name: "RW Stringing Service", href: "/stringing", description: "Badminton racket stringing (on a break)" },
  { name: "Mist Window Cleaning", href: "https://mistwindowcleaning.ca", description: "Residential & commercial window cleaning, Toronto & GTA" },
  { name: "Alpha Prep Tutoring", href: "/alpha-prep", description: "Freelance tutoring" },
];

export type Project = {
  title: string;
  role?: string;
  period: string;
  status: "In progress" | "Complete";
  description: string;
  tags: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    title: "ECG and respiration sensing",
    role: "TMU Photonics Group",
    period: "2026",
    status: "In progress",
    description:
      "I'm writing firmware for a TI analog front-end chip that measures the heart's electrical signal (ECG) and breathing, picked up from small changes in chest impedance.",
    tags: ["ECG", "Biosignals", "Firmware"],
  },
  {
    title: "rwangqz.ca",
    period: "2026",
    status: "In progress",
    description:
      "This site: a React + Vite hub with a Quartz-built course wiki written in Obsidian, deployed on Cloudflare Pages.",
    tags: ["React", "TypeScript", "Quartz"],
    href: "https://github.com/oRockstarCodes/rw-stringing-ace",
  },
];
