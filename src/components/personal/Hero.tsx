import { Component, lazy, Suspense, useCallback, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { me } from "@/data/personal";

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
  return (
    <section className="container grid items-center gap-8 pb-4 pt-24 md:pt-28 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <h1 data-hero="title" className="display text-6xl sm:text-7xl xl:text-8xl">
          {me.name}
        </h1>
        <div data-hero="line">
          <p className="mt-5 max-w-xl text-xl leading-relaxed">
            {me.tagline} {me.intro}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              to="/#projects"
              className="bg-accent px-5 py-3 font-semibold text-accent-foreground transition-colors hover:bg-foreground"
            >
              View my work
            </Link>
            {me.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
                className="link font-semibold text-accent"
              >
                {l.label}
              </a>
            ))}
          </div>
          <p className="num mt-6 border border-border bg-card px-4 py-2.5 text-lg text-accent">
            NOW: ECG firmware · TMU Photonics Group
          </p>
        </div>
      </div>

      <div className="relative h-[300px] border border-border bg-card sm:h-[380px] lg:h-[460px]">
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Quiet>
            <Suspense fallback={null}>
              <HeroHead onReady={onReady} spin={spin} />
            </Suspense>
          </Quiet>
        </div>
      </div>
    </section>
  );
};

export default Hero;
