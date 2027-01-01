import { lazy, Suspense, useCallback, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import VentureCard from "@/components/personal/VentureCard";
import Hero from "@/components/personal/Hero";
import Intro from "@/components/personal/Intro";
import PersonalLayout from "@/components/personal/PersonalLayout";
import Resume, { Section } from "@/components/personal/Resume";
import { courses, ventures } from "@/data/personal";
import { gsap, reducedMotion } from "@/lib/motion";

// three.js stays out of the main bundle.
const CourseScene = lazy(() => import("@/components/personal/CourseScene"));

// The start-up card plays on every page load, refreshes included. Moving around the site without
// a reload doesn't replay it.
let introPlayed = false;
const introDue = () => !introPlayed && !reducedMotion();

// The page's movement: blocks fade up on scroll, and on a first load the name card wipes away, then the hero's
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
      // Below the hero, blocks rise in as they scroll into view, tiles one after another.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const tiles = el.querySelectorAll("ul > li, ol.grid > li, ol.rail > li, dl > div");
        const targets = tiles.length && !el.hasAttribute("data-whole") ? tiles : el;
        // The tiles' hover transition would lag behind the tween.
        gsap.set(targets, { transition: "none" });
        gsap.from(targets, {
          y: 60,
          opacity: 0,
          scale: 0.96,
          duration: 0.8,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,translate,rotate,scale,opacity,transition",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });
      // The head drifts back and fades as the hero scrolls away.
      gsap.to("[data-parallax]", {
        y: 90,
        scale: 0.85,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: "[data-parallax]", start: "clamp(top 35%)", end: "bottom top", scrub: true },
      });
      if (!intro) return;

      const panel = scope.current!.querySelector("[data-intro=panel]");
      gsap.from("[data-intro=name]", { yPercent: 100, duration: 0.7, ease: "power3.out" });
      gsap.from("[data-intro=rule]", { scaleX: 0, duration: 1, ease: "power2.inOut" });

      let readable = false;
      let lifted = false;
      const lift = () => {
        if (lifted) return;
        lifted = true;
        introPlayed = true;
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


// Tells the tile under the pointer where its light should sit.
const trackPointer = (e: PointerEvent) => {
  const tile = (e.target as Element).closest<HTMLElement>(".glow");
  if (!tile) return;
  const r = tile.getBoundingClientRect();
  tile.style.setProperty("--x", `${e.clientX - r.left}px`);
  tile.style.setProperty("--y", `${e.clientY - r.top}px`);
};

const Home = () => {
  const page = useRef<HTMLDivElement>(null);
  const { covered, spin, onHeadReady } = useHomeMotion(page);
  return (
    <PersonalLayout overlay>
      <div ref={page} onPointerMove={trackPointer}>
        {covered && <Intro />}
        <Hero onHeadReady={onHeadReady} spin={spin} />

        <Resume />

        <section className="mt-24 bg-card/75 py-24 text-center md:mt-36 md:py-36">
          <div className="container">
            <h2 data-reveal className="display sweep text-5xl md:text-7xl">
              Melon Files
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-xl leading-relaxed md:text-2xl">
              My course wiki: linked notes from every course I take, with concepts, formulas, worked examples and
              interactive diagrams.
            </p>
            <a href="/melon-files/" className="mt-5 inline-block text-lg text-accent underline-offset-4 hover:underline">
              All notes <span aria-hidden="true">›</span>
            </a>
            <ul data-reveal className="mx-auto mt-12 grid max-w-5xl gap-4 text-left">
              {courses.map((c) => (
                <li key={c.href}>
                  {/* Each box wears the wiki's own theme (wiki/custom.scss). */}
                  <a
                    href={c.href}
                    className={`melon-course block overflow-hidden rounded-xl ${c.edition === "ece" ? "melon-ece" : ""}`}
                  >
                    <span className="melon-band flex justify-between gap-4 px-4 py-2 md:px-6">
                      <span>{c.code}</span>
                      <span>{c.term}</span>
                    </span>
                    <span className="melon-paper relative flex h-44 items-end px-4 py-5 md:h-52 md:items-center md:px-6">
                      <span className="melon-title relative z-10 text-3xl md:w-1/2 md:text-5xl">{c.name}</span>
                      <span className="absolute inset-0 opacity-50 md:left-1/2 md:opacity-100">
                        <Suspense fallback={null}>
                          <CourseScene code={c.code} chapters={c.chapters} />
                        </Suspense>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Section title="Also running">
          <ul className="grid gap-4">
            {ventures.map((v) => (
              <li key={v.name}>
                <VentureCard {...v} />
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </PersonalLayout>
  );
};

export default Home;
