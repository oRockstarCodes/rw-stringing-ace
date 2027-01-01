// Content for the personal side of rwangqz.ca. Edit freely.

export const me = {
  name: "Rocky Wang",
  handle: "rwangqz",
  tagline: "Computer Engineering student at Toronto Metropolitan University.",
  intro: "Looking for engineering internships and co\u2011op roles.",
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

// Only the file names are used, to count each course's chapters.
const chapterFiles = Object.keys(import.meta.glob("../../wiki/content/*/courses/*/ch*.md", { query: "?raw" }));

export const courses = Object.entries(courseNotes)
  .filter(([, text]) => !/^draft:\s*true\s*$/m.test(text))
  .map(([file, text]) => {
    const [, edition, slug] = file.match(/content\/([^/]+)\/courses\/([^/]+)\/index\.md$/) ?? [];
    const title = text.match(/^title:\s*"?(.+?)"?\s*$/m)?.[1] ?? slug;
    // "COE 328: Digital Systems" -> code "COE 328", name "Digital Systems"
    const [code, name] = title.includes(": ") ? title.split(/: (.+)/) : [slug.toUpperCase(), title];
    const term = text.match(/^term:\s*(.+?)\s*$/m)?.[1];
    const chapters = chapterFiles.filter((f) => f.includes(`/courses/${slug}/`)).length;
    return { code, name, term, chapters, edition, href: `/melon-files/${edition}/courses/${slug}/` };
  })
  .sort((a, b) => a.code.localeCompare(b.code));

export const ventures = [
  { name: "RW Stringing Service", href: "/stringing", description: "Badminton racket stringing (on a break)" },
  { name: "Mist Window Cleaning", href: "https://mistwindowcleaning.ca", description: "Residential & commercial window cleaning, Toronto & GTA" },
  { name: "Alpha Prep Tutoring", href: "/alpha-prep", description: "Freelance tutoring" },
];

export type Project = {
  /** The detail page lives at /projects/<slug>. */
  slug: string;
  title: string;
  role?: string;
  period: string;
  status: "In progress" | "Complete";
  description: string;
  tags: string[];
  /** Short points listed on the home page card. */
  highlights: string[];
  /** Sections of the detail page. */
  details: { heading: string; items: string[] }[];
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "ecg",
    title: "ECG and respiration sensing",
    role: "TMU Photonics Group",
    period: "2026",
    status: "In progress",
    description:
      "I'm writing firmware for a TI analog front-end chip that measures the heart's electrical signal (ECG) and breathing, picked up from small changes in chest impedance.",
    tags: ["ECG", "Biosignals", "Firmware"],
    highlights: [
      "Measures the heart's electrical signal and breathing",
      "Built on a Texas Instruments analog front-end chip",
      "I'm writing the firmware",
    ],
    details: [
      {
        heading: "How the signal flows",
        items: [
          "Electrodes pick up the signal from the body.",
          "The TI analog front-end measures it, including small changes in chest impedance.",
          "My firmware runs the chip.",
          "The result is an ECG trace and a breathing signal.",
        ],
      },
    ],
  },
  {
    slug: "oscilloscope",
    title: "Oscilloscope and signal generator",
    period: "2026",
    status: "In progress",
    description:
      "A bench instrument built around an EspoTek Labrador board and an Android tablet. I'm designing an add-on amplifier and a 3D-printed housing so it looks and works like a commercial one.",
    tags: ["Electronics", "EspoTek Labrador", "3D printing"],
    highlights: [
      "EspoTek Labrador board run from an Android tablet",
      "Add-on amplifier designed for up to 12 V peak to peak",
      "3D-printed housing planned",
    ],
    details: [
      {
        heading: "The design",
        items: [
          "An EspoTek Labrador board provides the oscilloscope and signal generator.",
          "A Galaxy Tab A is the screen and controls.",
          "A TL072 amplifier raises the generator output by 1.5 times, with an AC/DC switch.",
          "BNC sockets on the front for inputs and outputs.",
          "A USB-C hub so one plug can run everything.",
        ],
      },
      {
        heading: "Still to do",
        items: [
          "Breadboard and test the amplifier.",
          "Check that the tablet can charge while it runs the board.",
          "Change the open-source app so it accounts for the amplifier's gain.",
          "Design and print the housing.",
        ],
      },
    ],
  },
  {
    slug: "website",
    title: "rwangqz.ca",
    period: "2026",
    status: "In progress",
    description:
      "This site: a React + Vite hub with a Quartz-built course wiki written in Obsidian, deployed on Cloudflare Pages.",
    tags: ["React", "TypeScript", "Quartz"],
    highlights: [
      "React and Vite site with a Quartz course wiki",
      "Notes written in Obsidian",
      "Deployed on Cloudflare Pages",
    ],
    details: [
      {
        heading: "What's on it",
        items: [
          "These personal pages, with a 3D head built in three.js.",
          "Melon Files, my course wiki, with interactive diagrams.",
          "Pages for RW Stringing and Alpha Prep Tutoring.",
        ],
      },
      {
        heading: "How it gets published",
        items: [
          "I write course notes in Obsidian.",
          "Quartz builds them into the wiki.",
          "Pushing to main deploys the site on Cloudflare Pages.",
        ],
      },
    ],
    href: "https://github.com/oRockstarCodes/rw-stringing-ace",
  },
];
