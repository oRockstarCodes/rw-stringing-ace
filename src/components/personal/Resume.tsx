import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ProjectArt from "@/components/personal/ProjectArt";
import { courses, projects } from "@/data/personal";
import { credentials, education, experience, leadership, skills, type Position } from "@/data/resume";

// flip puts the heading on the right, so the page zigzags from one section to the next.
export const Section = ({
  id,
  title,
  flip,
  children,
}: {
  id?: string;
  title: string;
  flip?: boolean;
  children: ReactNode;
}) => (
  // scroll-mt keeps the heading clear of the fixed header when linked to.
  <section id={id} className="container scroll-mt-12 pt-24 md:pt-36">
    <div className="mx-auto max-w-6xl">
      <h2 data-reveal className={`display mb-10 text-4xl md:mb-14 md:text-6xl ${flip ? "text-right" : ""}`}>
        {title}
      </h2>
      <div data-reveal>{children}</div>
    </div>
  </section>
);

// Each skills tile has its own footprint, so the grid doesn't read as rows.
// rows of 4+2, then 2+2+2
const CERT_SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "sm:col-span-2 lg:col-span-2"];
const SPANS = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-6"];

// A timeline, one stop per organisation, with that organisation's roles together.
const Positions = ({ items }: { items: Position[] }) => (
  <ol className="rail timeline">
    {items.map((p, i) => (
      <li key={p.organization}>
        <div className="tile rounded-[1.75rem] bg-card p-6 md:p-8">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-[rgb(var(--c))]">{p.organization}</h3>
          {p.roles.map((r) => (
            <div key={r.title} className="mt-4 border-border [&+div]:border-t [&+div]:pt-4">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h4 className="text-xl font-semibold tracking-tight md:text-2xl">{r.title}</h4>
                <span className="num rounded-full bg-[rgb(var(--c)/0.14)] px-3 py-1 text-sm">{r.period}</span>
              </div>
              {r.summary && <p className="mt-2 leading-relaxed text-muted-foreground">{r.summary}</p>}
            </div>
          ))}
        </div>
      </li>
    ))}
  </ol>
);

const CARD = "w-full rounded-[2rem] bg-card/70 p-6 md:p-8";
const LABEL = "text-sm font-semibold text-[rgb(var(--c))] md:text-base";

const Resume = () => {
  return (
    <>
      <section id="projects" className="container mt-16 scroll-mt-12 py-24 md:py-36">
        <div className="mx-auto max-w-6xl">
          <h2 data-reveal className="display mb-10 text-4xl md:mb-14 md:text-6xl">
            Current projects
          </h2>
          {projects.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={p.slug}
                data-reveal
                data-whole
                className={`tile relative mt-8 grid items-stretch gap-6 md:gap-10 ${CARD} ${
                  flip ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]"
                }`}
              >
                <div>
                  <p className={LABEL}>{p.role ? `Research · ${p.role}` : "Personal project"}</p>
                  <h3 className="display mt-3 text-3xl md:text-5xl">
                    {/* The ::after covers the card, so all of it opens the project. */}
                    <Link to={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:rounded-[2rem]">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.description}</p>
                  <ul className="rail mt-6">
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <p className="num mt-6 text-sm text-muted-foreground">
                    {p.status}, {p.period}
                    <span className="ml-4 text-base text-[rgb(var(--c))]" aria-hidden="true">
                      Read more ›
                    </span>
                  </p>
                </div>
                <div
                  className={`min-h-48 bg-[rgb(var(--c)/0.12)] p-6 ${
                    flip ? "rounded-[1.5rem] rounded-tr-[6rem] lg:order-first" : "rounded-[1.5rem] rounded-bl-[6rem]"
                  }`}
                >
                  <ProjectArt slug={p.slug} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="skills" className="container scroll-mt-12 pt-24 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <h2 data-reveal className="display mb-10 text-right text-4xl md:mb-14 md:text-6xl">
            Skills
          </h2>
          <dl data-reveal className="grid gap-3 lg:grid-cols-6">
            {[...skills, { group: "Coursework", items: courses.map((c) => c.name) }].map((s, i) => (
              <div key={s.group} className={`tile rounded-[1.75rem] bg-card p-7 md:p-9 ${SPANS[i % SPANS.length]}`}>
                <dt className="text-2xl font-semibold tracking-tight text-[rgb(var(--c))]">{s.group}</dt>
                <dd className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span key={item} className="rounded-full bg-[rgb(var(--c)/0.12)] px-3 py-1">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Section id="education" title="Education" flip>
        <ol className="grid gap-3 lg:grid-cols-[3fr_2fr]">
          {education.map((e) => (
            <li key={e.school} className="tile rounded-[1.75rem] bg-card p-7 md:p-9">
              <h3 className="text-2xl font-semibold tracking-tight">{e.school}</h3>
              <p className="mt-2 text-lg text-muted-foreground">{e.credential}</p>
              <p className="num mt-4 text-sm text-[rgb(var(--c))]">{e.period}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Side by side, the right column starting lower. */}
      <div className="container pt-24 md:pt-36">
        <div className="mx-auto grid max-w-6xl gap-x-8 gap-y-24 lg:grid-cols-2">
          <section id="experience" className="scroll-mt-12">
            <h2 data-reveal className="display mb-10 text-4xl md:text-6xl">
              Experience
            </h2>
            <div data-reveal>
              <Positions items={experience} />
            </div>
          </section>
          <section id="leadership" className="scroll-mt-12 lg:pt-24">
            <h2 data-reveal className="display mb-10 text-right text-4xl md:text-6xl">
              Leadership
            </h2>
            <div data-reveal>
              <Positions items={leadership} />
            </div>
          </section>
        </div>
      </div>

      <Section id="certifications" title="Certifications and awards">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {credentials.map((c, i) => (
            <li key={c.name} className={`tile relative rounded-3xl bg-card p-7 ${CERT_SPANS[i % CERT_SPANS.length]}`}>
              <h3 className="text-lg font-semibold">{c.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {c.issuer}, {c.date}
              </p>
              {c.href && (
                // The ::after covers the tile, so all of it opens the certificate.
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View certificate: ${c.name}`}
                  className="mt-3 inline-block text-[rgb(var(--c))] underline-offset-4 after:absolute after:inset-0 after:rounded-3xl hover:underline"
                >
                  View certificate <span aria-hidden="true">›</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
};

export default Resume;
