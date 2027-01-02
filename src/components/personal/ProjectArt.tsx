// A big drawing of what each project is about, in the card's colour (--c). Decoration only.
const ART: Record<string, string> = {
  // heartbeat trace
  ecg: "M0 60h38l8-10 8 10h14l6 10 10-56 10 64 8-18h16q10-22 20 0h62",
  // sine wave, then square wave
  oscilloscope: "M0 60q16-52 32 0t32 0t32 0h8v-28h24v56h24V32h24v28h24",
  // browser window
  website: "M30 14h140v92H30zM30 34h140M40 24h2M52 24h2M64 24h2M46 52h60M46 68h108M46 82h84",
};

const ProjectArt = ({ slug }: { slug: string }) => (
  <svg
    viewBox="0 0 200 120"
    aria-hidden="true"
    className="h-full w-full fill-none stroke-[rgb(var(--c))]"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={ART[slug]} />
  </svg>
);

export default ProjectArt;
