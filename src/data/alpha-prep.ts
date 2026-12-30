// Content for Alpha Prep Tutoring (/alpha-prep), taken from its flyer. Edit freely.

export const alphaPrep = {
  name: "Alpha Prep Tutoring",
  email: "tutoringalphaprep@gmail.com",
};

// Descriptions and unit names follow the course outlines in the Alpha Prep Drive.
export const courseGroups = [
  {
    subject: "Math",
    courses: [
      {
        grade: 9,
        name: "Grade 9 Math",
        code: "MTH1W",
        about: "Number, algebra, data, geometry and financial literacy, with coding and real-life modelling.",
        units: ["Number", "Algebra and coding", "Data", "Geometry and measurement", "Financial literacy"],
      },
      {
        grade: 10,
        name: "Grade 10 Math (Academic)",
        code: "MPM2D",
        about: "Quadratic relations, linear systems, analytic geometry and trigonometry of right and acute triangles.",
        units: ["Quadratic relations", "Analytic geometry", "Trigonometry"],
      },
      {
        grade: 11,
        name: "Functions",
        code: "MCR3U",
        about: "The function concept, including exponential and trigonometric functions, inverses and equivalent expressions.",
        units: ["Characteristics of functions", "Exponential functions", "Discrete functions: sequences, series and finance", "Trigonometric functions"],
      },
      {
        grade: 12,
        name: "Advanced Functions",
        code: "MHF4U",
        about: "Polynomial, rational, logarithmic and trigonometric functions, plus combining functions and rates of change.",
        units: ["Exponential and logarithmic functions", "Trigonometric functions", "Polynomial and rational functions", "Characteristics of functions and rates of change"],
      },
      {
        grade: 12,
        name: "Calculus & Vectors",
        code: "MCV4U",
        about: "Derivatives and their applications, then vectors, lines and planes in three-space.",
        units: ["Rate of change", "Derivatives and their applications", "Geometry and algebra of vectors"],
      },
      {
        grade: 12,
        name: "Data Management",
        code: "MDM4U",
        about: "Organizing and analysing data, probability and statistics, ending in an investigation project.",
        units: ["Counting and probability", "Probability distributions", "Organization of data for analysis", "Statistical analysis", "Culminating investigation"],
      },
    ],
  },
  {
    subject: "Science",
    courses: [
      {
        grade: 9,
        name: "Grade 9 Science",
        code: "SNC1W",
        about: "All four sciences, with STEM skills built through research, experiments and engineering design.",
        units: ["Biology: sustainable ecosystems and climate change", "Chemistry: the nature of matter", "Physics: electricity", "Earth and space: space exploration"],
      },
      {
        grade: 10,
        name: "Grade 10 Science (Academic)",
        code: "SNC2D",
        about: "Cells and body systems, chemical reactions, climate change and light.",
        units: ["Biology: tissues, organs and systems", "Chemistry: chemical reactions", "Earth and space: climate change", "Physics: light and geometric optics"],
      },
      {
        grade: 11,
        name: "Grade 11 Biology",
        code: "SBI3U",
        about: "Biodiversity, evolution and genetics, plus how animals and plants are built and function.",
        units: ["Diversity of living things", "Evolution", "Genetic processes", "Animals: structure and function", "Plants: anatomy, growth and function"],
      },
      {
        grade: 11,
        name: "Grade 11 Chemistry",
        code: "SCH3U",
        about: "Chemical bonding, reactions and quantities, then solutions and the behaviour of gases.",
        units: ["Matter, chemical trends and chemical bonding", "Chemical reactions", "Quantities in chemical reactions", "Solutions and solubility", "Gases and atmospheric chemistry"],
      },
      {
        grade: 11,
        name: "Grade 11 Physics",
        code: "SPH3U",
        about: "Motion, forces, energy, waves and sound, and electricity and magnetism.",
        units: ["Kinematics", "Forces", "Energy and society", "Waves and sound", "Electricity and magnetism"],
      },
      {
        grade: 12,
        name: "Grade 12 Biology",
        code: "SBI4U",
        about: "Biochemistry, metabolism, molecular genetics, homeostasis and population dynamics.",
        units: ["Biochemistry", "Metabolic processes", "Molecular genetics", "Homeostasis", "Population dynamics"],
      },
      {
        grade: 12,
        name: "Grade 12 Chemistry",
        code: "SCH4U",
        about: "Organic chemistry, the structure of matter, energy and reaction rates, equilibrium and electrochemistry.",
        units: ["Organic chemistry", "Structure and properties of matter", "Energy changes and rates of reaction", "Chemical systems and equilibrium", "Electrochemistry"],
      },
      {
        grade: 12,
        name: "Grade 12 Physics",
        code: "SPH4U",
        about: "Forces, energy and fields, the wave nature of light, quantum mechanics and special relativity.",
        units: ["Dynamics", "Energy and momentum", "Gravitational, electric and magnetic fields", "The wave nature of light", "Revolutions in modern physics: quantum mechanics and special relativity"],
      },
    ],
  },
];

// Online tutoring only. Rates in CAD.
export const pricing = {
  // 1-on-1 and group (2–3 students, per student) rates per hour, by grade.
  hourly: {
    9: { solo: "$30", group: "$20" },
    10: { solo: "$32", group: "$20" },
    11: { solo: "$34", group: "$25" },
    12: { solo: "$36", group: "$25" },
  } as Record<number, { solo: string; group: string }>,
  classRate: "$15",
  bundles: [
    { name: "Small group, Grades 9–10", detail: "2–3 students", save: "$30", price: "$370" },
    { name: "Small group, Grades 11–12", detail: "2–3 students", save: "$30", price: "$470" },
    { name: "Class", detail: "4 or more students", save: "$25", price: "$275" },
  ],
  discounts: [
    { name: "Book monthly", headline: "Free hours", detail: "Book 12 hours of 1-on-1 in a month and pay for 11. Book 16 and pay for 14. Paid upfront; reschedule with 72 hours’ notice." },
    { name: "Returning students", headline: "Price freeze", detail: "Move up a grade and keep last year’s 1-on-1 rate for one school year, if you took lessons with us the year before." },
    { name: "Siblings", headline: "10% off", detail: "Every 1-on-1 session." },
    { name: "Refer a family", headline: "1 free hour", detail: "Yours once a new family you refer completes 8 hours." },
  ],
  included: ["Progress reports", "Flexible scheduling", "Ontario curriculum aligned", "Personalized approach"],
};

// Shown on /alpha-prep/tutors. Add an entry for each new tutor.
// Marks are from the TMU transcript (Fall 2025 and Winter 2026).
export const tutors = [
  {
    name: "Rocky Wang",
    role: "Math and Physics tutor · Computer Engineering student, Toronto Metropolitan University",
    about: [
      "Rocky tutors Grade 9–12 Math and Physics one-on-one with Alpha Prep, and has done so since September 2025. Lessons are planned around each student’s gaps and goals, with the pace adjusted ahead of tests and exams.",
      "Before university, Rocky spent two school years as a peer tutor with the Toronto District School Board, helping students in Grades 9 to 11 with math, science and physics. Coaching high school badminton and working as a camp counsellor added practice in explaining things step by step.",
      "Rocky is in the Computer Engineering program at TMU and expects to graduate in 2030.",
    ],
    facts: [
      { term: "University standing", detail: "4.10 GPA out of 4.33, on the Dean’s List in both terms of first year." },
      { term: "Math", detail: "A+ in Calculus I, Calculus II and Linear Algebra." },
      { term: "Physics and chemistry", detail: "A in Mechanics, Waves and Fields, and General Chemistry." },
      { term: "Outside class", detail: "Writes firmware for heart and breathing sensing with the TMU Photonics Group, and keeps a public wiki of university course notes." },
    ],
    links: [
      { label: "Course notes", href: "/melon-files/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/rockywangqz/" },
    ],
  },
];
