import { Component, lazy, Suspense, useCallback, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { me } from "@/data/personal";
import { canHover, reducedMotion } from "@/lib/motion";

const HeroHead = lazy(() => import("./HeroHead"));

// If the 3D chunk fails to download, the rest of the page carries on without the head.
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// One line of chrome lettering, stretched to exactly the width of its box.
const ChromeLine = ({ text, width, className }: { text: string; width: number; className?: string }) => (
  <svg viewBox={`0 0 ${width} 150`} aria-hidden="true" className={`block w-full ${className ?? ""}`}>
    <text
      x="0"
      y="132"
      textLength={width}
      lengthAdjust="spacingAndGlyphs"
      fill="url(#chrome)"
      style={{ fontFamily: "Archivo, system-ui, sans-serif", fontWeight: 900, fontStretch: "125%", fontSize: 176 }}
    >
      {text}
    </text>
  </svg>
);

const Hero = () => {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const first = me.name.split(" ")[0].toUpperCase();
  const hint = canHover() ? "Move · Hold · Click my face" : "Tap · Hold my face";

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-background pt-24">
      {/* Its own layer, so the endless drift is moved by the compositor instead of repainted. */}
      <div
        data-hero="glow"
        className="absolute inset-0 will-change-transform bg-[radial-gradient(ellipse_55%_55%_at_50%_52%,hsl(var(--gold-glow)/0.11),transparent_75%)]"
      />

      {/* The gradient both lines of lettering are filled with. */}
      <svg width="0" height="0" aria-hidden="true" className="absolute">
        <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0.18" stopColor="#ffffff" />
          <stop offset="0.44" stopColor="#d6d7de" />
          <stop offset="0.52" stopColor="#45464f" />
          <stop offset="0.64" stopColor="#c9cad1" />
          <stop offset="0.86" stopColor="#ffffff" />
        </linearGradient>
      </svg>

      <h1 aria-label={`Hey, I'm ${me.name}`} className="relative mx-auto w-full max-w-[1500px] px-4 md:px-12">
        <span data-hero="title" className="hidden sm:block">
          <ChromeLine text={`HEY, I'M ${first}`} width={1500} />
        </span>
        <span data-hero="title" className="block sm:hidden">
          <ChromeLine text="HEY, I'M" width={860} />
          <ChromeLine text={first} width={860} />
        </span>
      </h1>

      {/* The head overlaps the bottom of the lettering. */}
      <div className="pointer-events-none relative z-10 -mt-[calc(4vw+40px)] min-h-[340px] flex-1 sm:-mt-[calc(2.3vw+36px)] lg:mb-20">
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Quiet>
            <Suspense fallback={null}>
              <HeroHead onReady={onReady} />
            </Suspense>
          </Quiet>
        </div>
      </div>

      <div className="relative z-20 flex flex-col items-start gap-6 px-6 pb-10 lg:absolute lg:inset-x-12 lg:bottom-10 lg:flex-row lg:items-end lg:justify-between lg:px-0 lg:pb-0 lg:pointer-events-none">
        <div className="max-w-[18rem] lg:pointer-events-auto">
          <p data-hero="line" className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Computer Engineering · Toronto
          </p>
          <p data-hero="line" className="mt-3 text-sm leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">{me.tagline}</strong> {me.intro}
          </p>
        </div>
        <div data-hero="line" className="lg:pointer-events-auto">
          <a href="/melon-files/" className="btn-gold px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em]">
            Open Melon Files <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground lg:flex"
      >
        Scroll
        <span className="h-9 w-px bg-gradient-to-b from-muted-foreground/60 to-transparent" />
      </div>

      {ready && !reducedMotion() && (
        <p className="absolute right-3 top-1/2 z-20 -translate-y-1/4 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground [writing-mode:vertical-rl] md:right-12">
          {hint}
        </p>
      )}
    </section>
  );
};

export default Hero;
