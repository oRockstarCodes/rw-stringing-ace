import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Hero from "@/components/personal/Hero";
import PersonalLayout from "@/components/personal/PersonalLayout";
import { courses, ventures } from "@/data/personal";
import { gsap, reducedMotion } from "@/lib/motion";

// Hero entrance, the page's one authored movement: the lettering rises in, then the text.
const useHeroMotion = (scope: React.RefObject<HTMLElement>) =>
  useLayoutEffect(() => {
    if (reducedMotion() || !scope.current) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero=title]", { y: 48, opacity: 0, duration: 0.85 })
        .from("[data-hero=line]", { y: 18, opacity: 0, duration: 0.6, stagger: 0.12 }, "-=0.45");
    }, scope);
    return () => ctx.revert();
  }, [scope]);

const Home = () => {
  const page = useRef<HTMLDivElement>(null);
  useHeroMotion(page);
  return (
    <PersonalLayout overlay>
      <div ref={page}>
        <Hero />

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
