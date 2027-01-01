// Resume content for the home page, from LinkedIn and Rocky's notes (December 2026).
// Newest first within each list. Edit freely.

export type Role = {
  title: string;
  period: string;
  summary?: string;
};

export type Position = {
  organization: string;
  roles: Role[];
};

export const experience: Position[] = [
  {
    organization: "TMU Photonics Group",
    roles: [
      {
        title: "Research Assistant",
        period: "Dec 2026 – Present",
        summary:
          "Writing firmware for a Texas Instruments analog front-end chip that measures ECG and respiration.",
      },
    ],
  },
  {
    organization: "Toronto MetRobotics",
    roles: [{ title: "Finance Associate", period: "Oct 2025 – Present", summary: "Handle the team's reimbursements." }],
  },
  {
    organization: "Shoppers Drug Mart",
    roles: [
      {
        title: "Merchandiser",
        period: "Aug 2024 – Dec 2025",
        summary: "Managed displays and inventory across several store sections and helped customers on the floor.",
      },
      { title: "Co-op Student", period: "Jul 2024 – Aug 2024", summary: "Cashiering and merchandising." },
    ],
  },
  {
    organization: "CICS Immigration",
    roles: [
      {
        title: "Summer Camp Counselor",
        period: "Jul 2023 – Aug 2023",
        summary: "Supervised campers and led workshops and recreational activities.",
      },
    ],
  },
  {
    organization: "Toronto District School Board",
    roles: [
      {
        title: "Community Coach",
        period: "Mar 2026 – Present",
        summary:
          "Coach a varsity co-ed badminton team, leading team meetings before games and advising players on court.",
      },
    ],
  },
  {
    organization: "Self-employed",
    roles: [
      {
        title: "Independent Badminton Coach",
        period: "Jul 2024 – Present",
        summary:
          "One-on-one and group coaching for recreational and competitive players, with training plans built around each player's technique, footwork and tournament goals.",
      },
      {
        title: "Badminton Racket Stringer",
        period: "Since Jan 2024, now on a break",
        summary:
          "Strung 2 to 6 rackets a week for recreational and competitive players, advising on string choice and tension.",
      },
    ],
  },
  {
    organization: "Progress Badminton Club",
    roles: [
      {
        title: "Badminton Coach and Equipment Specialist",
        period: "Aug 2023 – Aug 2024",
        summary: "Led group lessons, ran the club's stringing service and managed equipment inventory and sales.",
      },
    ],
  },
];

export const leadership: Position[] = [
  {
    organization: "Engineers for a Sustainable World, TMU",
    roles: [
      {
        title: "Vice President Finance",
        period: "Jun 2026 – Present",
        summary:
          "Manage all of the club's finances, including budget tracking and reimbursements. Raised over $10,000 from sources including MUES and SIF.",
      },
      {
        title: "Director of Finance and Public Relations",
        period: "Feb 2026 – Jul 2026",
        summary: "Processed the club's reimbursements.",
      },
    ],
  },
  {
    organization: "Agincourt Collegiate Institute",
    roles: [
      {
        title: "Mentor Advisor, Mentor Council",
        period: "May 2023 – Jun 2025",
        summary:
          "Supervised and trained student mentors, organized Grade 9 orientation and launched a council website with resources for mentors and new students.",
      },
      {
        title: "Student Mentor, Mentor Council",
        period: "May 2022 – May 2023",
        summary: "Helped Grade 9 students through the move to high school.",
      },
      {
        title: "Badminton Team Captain and Head Coach",
        period: "Sep 2024 – Jun 2025",
        summary: "Coached 20+ student-athletes, including a pair who medalled at the OFSAA provincial championships.",
      },
      {
        title: "Badminton Club President",
        period: "Sep 2024 – Jun 2025",
        summary: "Ran practices and events and managed the club's budget, equipment and scheduling.",
      },
    ],
  },
];

export const education = [
  {
    school: "Toronto Metropolitan University",
    credential: "Bachelor of Engineering, Computer Engineering",
    period: "Jun 2025 – Apr 2030 (expected)",
  },
  { school: "Agincourt Collegiate Institute", credential: "High school", period: "Sep 2021 – Jun 2025" },
];

export const skills = [
  { group: "Hardware and firmware", items: ["Firmware", "Texas Instruments analog front-end chips", "ECG and respiration sensing"] },
  { group: "Languages", items: ["Java", "JavaScript", "PHP", "HTML", "CSS", "MATLAB"] },
  { group: "Frameworks and services", items: ["React", "Node.js", "Firebase", "Cloud Firestore"] },
  { group: "Coaching", items: ["Sports coaching", "Athlete development", "Player safety"] },
];

// href is the "Show credential" link on LinkedIn, where there is one.
export const credentials: { name: string; issuer: string; date: string; href?: string }[] = [
  { name: "MATLAB Onramp", issuer: "MathWorks", date: "Nov 2026", href: "https://matlabacademy.mathworks.com/progress/share/certificate.html?id=64afb6ff-f790-4c37-ac16-205f3d86a50c" },
  { name: "Claude Code 101", issuer: "Anthropic", date: "Nov 2026", href: "https://verify.skilljar.com/c/nvvbeh6ciwyh" },
  { name: "Claude Cowork", issuer: "Anthropic", date: "Nov 2026", href: "https://verify.skilljar.com/c/a2zbw6umdawu" },
  { name: "Safe Sport Training", issuer: "Coaching Association of Canada", date: "Mar 2026" },
  { name: "Community Service Achievement Award", issuer: "City of Markham", date: "Sep 2023" },
];
