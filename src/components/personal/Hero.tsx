import { Component, lazy, Suspense, useCallback, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { me } from "@/data/personal";
import WideLine from "./WideLine";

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

// onHeadReady must be a stable function: a new one rebuilds the 3D scene.
const Hero = ({ onHeadReady, spin }: { onHeadReady?: () => void; spin?: boolean }) => {
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => {
    setReady(true);
    onHeadReady?.();
  }, [onHeadReady]);
  const first = me.name.split(" ")[0].toUpperCase();

  return (
    <section className="relative flex flex-col overflow-hidden pt-20 md:pt-24 lg:min-h-[100svh]">
      <h1 aria-label={`Hey, I'm ${me.name}`} className="container relative">
        <span data-hero="title" className="hidden sm:block">
          <WideLine text={`HEY, I'M ${first}`} width={1500} />
        </span>
        <span data-hero="title" className="block sm:hidden">
          <WideLine text="HEY, I'M" width={860} />
          <WideLine text={first} width={860} />
        </span>
      </h1>

      {/* The head overlaps the bottom of the lettering. Below lg the stage is sized from the
          width, which is what limits the head there, so no empty gap opens under it. */}
      <div className="pointer-events-none relative z-10 -mt-[calc(4vw+40px)] h-[min(80vw,480px)] sm:-mt-[calc(2.3vw+36px)] lg:h-auto lg:min-h-[340px] lg:flex-1">
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Quiet>
            <Suspense fallback={null}>
              <HeroHead onReady={onReady} spin={spin} />
            </Suspense>
          </Quiet>
        </div>
      </div>

      <div className="container relative z-20 flex flex-col items-start gap-6 pb-12 pt-4 lg:flex-row lg:items-end lg:justify-between lg:pb-10 lg:pointer-events-none">
        <p data-hero="line" className="max-w-md text-lg leading-snug text-muted-foreground lg:pointer-events-auto">
          <span className="font-semibold text-foreground">{me.tagline}</span> {me.intro}
        </p>
        <div data-hero="line" className="flex flex-wrap items-center gap-x-6 gap-y-4 lg:pointer-events-auto">
          <Link
            to="/#projects"
            className="rounded-md bg-accent px-6 py-3.5 text-base font-bold text-accent-foreground transition-colors hover:bg-foreground"
          >
            View resume
          </Link>
          <div className="flex gap-x-6">
            {me.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="link font-medium"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
