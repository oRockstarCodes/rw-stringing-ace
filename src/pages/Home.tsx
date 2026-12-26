import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Hero from "@/components/personal/Hero";
import Intro from "@/components/personal/Intro";
import PersonalLayout from "@/components/personal/PersonalLayout";
import { courses, ventures } from "@/data/personal";
import { gsap, reducedMotion } from "@/lib/motion";

// The start-up card plays once per visit (per tab session), so coming back from the Melon Files,
// which is a separate build and so a full page load, doesn't replay it.
const INTRO_KEY = "intro-seen";
const introDue = () => {
  if (reducedMotion()) return false;
  try {
    return !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return false; // storage blocked: skip it rather than replay it on every load
  }
};

// The page's one authored movement: on a first load the name card wipes away, then the hero's
// lettering rises in, then the text. The card waits for the 3D head: at least 1 s so the name can
// be read, at most 2.5 s in case the head never arrives.
const useHomeMotion = (scope: React.RefObject<HTMLElement>) => {
  const [intro] = useState(introDue);
  const [covered, setCovered] = useState(intro);
  const [spin, setSpin] = useState(false); // the head's spin, as the card wipes away
  const headReady = useRef(false);
  const tryLift = useRef(() => {});
  const onHeadReady = useCallback(() => {
    headReady.current = true;
    tryLift.current();
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion() || !scope.current) return;
    const ctx = gsap.context(() => {
      const hero = gsap
        .timeline({ paused: intro, defaults: { ease: "power3.out" } })
        .from("[data-hero=title]", { y: 48, opacity: 0, duration: 0.85 })
        .from("[data-hero=line]", { y: 18, opacity: 0, duration: 0.6, stagger: 0.12 }, "-=0.45");
      if (!intro) return;

      const panel = scope.current!.querySelector("[data-intro=panel]");
      gsap.from("[data-intro=name]", { yPercent: 100, duration: 0.7, ease: "power3.out" });
      gsap.from("[data-intro=rule]", { scaleX: 0, duration: 1, ease: "power2.inOut" });

      let readable = false;
      let lifted = false;
      const lift = () => {
        if (lifted) return;
        lifted = true;
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {
          // nothing to do: introDue skips the card when storage is blocked
        }
        gsap.to(panel, { yPercent: -100, duration: 0.75, ease: "power4.inOut", onComplete: () => setCovered(false) });
        gsap.delayedCall(0.4, () => {
          hero.play();
          setSpin(true);
        });
      };
      tryLift.current = () => {
        if (readable && headReady.current) lift();
      };
      gsap.delayedCall(1, () => {
        readable = true;
        tryLift.current();
      });
      gsap.delayedCall(2.5, lift);
    }, scope);
    return () => {
      tryLift.current = () => {};
      ctx.revert();
    };
  }, [scope, intro]);

  return { covered, spin, onHeadReady };
};

const Home = () => {
  const page = useRef<HTMLDivElement>(null);
  const { covered, spin, onHeadReady } = useHomeMotion(page);
  return (
    <PersonalLayout overlay>
      <div ref={page}>
        {covered && <Intro />}
        <Hero onHeadReady={onHeadReady} spin={spin} />

        {/* The wiki is the main thing here, so its courses are listed right under the hero. */}
        <section className="container py-16 md:py-24">
          <h2 className="display text-4xl sm:text-6xl">Melon Files</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            My course wiki: linked notes from every course I take, with concepts, formulas, worked examples and
            interactive diagrams.{" "}
            <a href="/melon-files/" className="link font-medium text-foreground">
              All notes
            </a>
          </p>
          <ul className="mt-10 border-t border-foreground/25">
            {courses.map((c) => (
              <li key={c.href} className="border-b border-border">
                <a
                  href={c.href}
                  className="group grid gap-x-8 py-5 sm:grid-cols-[9rem_1fr] sm:items-baseline md:py-6"
                >
                  <span className="font-semibold tabular-nums text-muted-foreground transition-colors group-hover:text-accent">
                    {c.code}
                  </span>
                  <span className="text-2xl font-bold [font-stretch:112%] decoration-accent decoration-2 underline-offset-[0.22em] group-hover:underline md:text-4xl">
                    {c.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="container pb-20">
          <h2 className="text-lg font-bold">Also running</h2>
          <ul className="mt-5 grid gap-8 md:grid-cols-3">
            {ventures.map((v) => (
              <li key={v.name}>
                <p className="font-semibold">
                  {!v.href ? (
                    v.name
                  ) : v.href.startsWith("/") ? (
                    <Link to={v.href} className="link">
                      {v.name}
                    </Link>
                  ) : (
                    <a href={v.href} target="_blank" rel="noreferrer" className="link">
                      {v.name}
                    </a>
                  )}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PersonalLayout>
  );
};

export default Home;
