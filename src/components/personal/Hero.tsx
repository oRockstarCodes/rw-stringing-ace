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
    <section className="aura">
    {/* One screen tall: the head takes whatever height the words leave, so it is never cut off. */}
    <div className="container flex min-h-[100svh] flex-col items-center pt-[clamp(4.5rem,11svh,8rem)] text-center">
      <h1 data-hero="title" className="display sweep text-[clamp(3.5rem,min(10vw,14svh),8rem)]">
        {me.name}
      </h1>
      <div data-hero="line">
        <p className="mx-auto mt-4 max-w-2xl text-balance text-xl lg:max-w-4xl font-medium leading-snug md:text-[1.75rem]">
          {me.tagline} <span className="text-muted-foreground">{me.intro}</span>
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-lg">
          <Link to="/#projects" className="rounded-full bg-accent px-6 py-2.5 text-accent-foreground hover:bg-accent/90">
            View my work
          </Link>
          {me.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              {...(l.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              className="text-accent underline-offset-4 hover:underline"
            >
              {l.label} <span aria-hidden="true">›</span>
            </a>
          ))}
        </div>
      </div>

      <div data-parallax className="relative mt-2 min-h-[280px] w-full flex-1">
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <Quiet>
            <Suspense fallback={null}>
              <HeroHead onReady={onReady} spin={spin} />
            </Suspense>
          </Quiet>
        </div>
      </div>
    </div>
    </section>
  );
};

export default Hero;
