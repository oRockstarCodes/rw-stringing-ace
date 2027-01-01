import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { hue } from "@/components/personal/hue";
import { courses, projects } from "@/data/personal";
import { credentials, education, experience, leadership, skills, type Position } from "@/data/resume";

export const Section = ({ id, title, children }: { id?: string; title: string; children: ReactNode }) => (
  // scroll-mt keeps the heading clear of the fixed header when linked to.
  <section id={id} className="container scroll-mt-12 pt-24 md:pt-36">
    <h2 data-reveal className="display text-center text-4xl md:text-6xl">
      {title}
    </h2>
    <div data-reveal className="mx-auto mt-10 max-w-5xl md:mt-14">
      {children}
    </div>
  </section>
);

// A timeline, one stop per organisation, with that organisation's roles together.
const Positions = ({ items }: { items: Position[] }) => (
  <ol className="rail timeline">
    {items.map((p, i) => (
      <li key={p.organization} style={hue(i)}>
        <div className="glow rounded-[1.75rem] bg-card p-6 md:p-8">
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

const CARD = "mx-auto w-full max-w-5xl rounded-[2rem] bg-card/70 p-6 md:p-10";
const LABEL = "text-sm font-semibold text-accent md:text-base";

const Resume = () => {
  return (
    <>
      <section id="projects" className="aura mt-16 scroll-mt-12 py-24 text-center md:py-36">
        <div className="container">
          <h2 data-reveal className="display mb-10 text-4xl md:mb-14 md:text-6xl">
            Current projects
          </h2>
          {projects.map((p, i) => (
            <article
              key={p.slug}
              data-reveal
              data-whole
              style={hue(i)}
              className={`glow relative mt-6 grid gap-x-12 gap-y-6 text-left lg:grid-cols-[3fr_2fr] ${CARD}`}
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
                <p className="num mt-4 text-sm text-muted-foreground">
                  {p.status}, {p.period}
                </p>
              </div>
              <div className="flex flex-col justify-between gap-6">
                <ul className="rail text-lg">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="text-lg text-accent" aria-hidden="true">
                  Read more ›
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Section id="skills" title="Skills">
        <dl className="grid gap-3 md:grid-cols-2">
          {[...skills, { group: "Coursework", items: courses.map((c) => c.name) }].map((s, i) => (
            <div key={s.group} style={hue(i)} className="glow rounded-[1.75rem] bg-card p-7 last:odd:md:col-span-2 md:p-9">
              <dt className="text-2xl font-semibold tracking-tight">{s.group}</dt>
              <dd className="mt-3 text-lg leading-relaxed text-muted-foreground">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="Education">
        <ol className="grid gap-3 md:grid-cols-2">
          {education.map((e, i) => (
            <li key={e.school} style={hue(i)} className="glow rounded-[1.75rem] bg-card p-7 text-center md:p-10">
              <h3 className="text-2xl font-semibold tracking-tight">{e.school}</h3>
              <p className="mt-2 text-lg text-muted-foreground">{e.credential}</p>
              <p className="num mt-4 text-sm text-muted-foreground">{e.period}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="experience" title="Experience">
        <Positions items={experience} />
      </Section>

      <Section id="leadership" title="Leadership">
        <Positions items={leadership} />
      </Section>

      <Section id="certifications" title="Certifications and awards">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((c, i) => (
            <li key={c.name} style={hue(i)} className="glow relative rounded-3xl bg-card p-7 text-center">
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
                  className="mt-3 inline-block text-accent underline-offset-4 after:absolute after:inset-0 after:rounded-3xl hover:underline"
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
