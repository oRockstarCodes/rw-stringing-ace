import type { ReactNode } from "react";
import { courses, projects } from "@/data/personal";
import { credentials, education, experience, leadership, skills, type Position } from "@/data/resume";

// The route the signal takes in the current research project, the first in the list.
const SIGNAL = ["electrodes", "TI front-end", "my firmware", "ECG and breathing"];

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  // scroll-mt keeps the heading clear of the fixed header when linked to.
  <section id={id} className="container scroll-mt-20 pt-14 md:scroll-mt-24 md:pt-16">
    <h2 className="border-t border-foreground pt-2 text-lg font-semibold">{title}</h2>
    <div className="mt-2">{children}</div>
  </section>
);

// One ruled line of a list: a number, what it was, and when.
const Row = ({ n, when, children }: { n: number; when: string; children: ReactNode }) => (
  <li className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-border py-4 md:grid-cols-[2.5rem_1fr_14rem]">
    <span className="num text-accent" aria-hidden="true">
      {String(n).padStart(2, "0")}
    </span>
    <div>{children}</div>
    <span className="num col-start-2 text-sm text-muted-foreground md:col-start-3 md:text-right">{when}</span>
  </li>
);

const Positions = ({ items }: { items: Position[] }) => {
  const roles = items.flatMap((p) => p.roles.map((r) => ({ ...r, organization: p.organization })));
  return (
    <ol>
      {roles.map((r, i) => (
        <Row key={r.organization + r.title} n={i + 1} when={r.period}>
          <h3 className="text-xl font-semibold">{r.title}</h3>
          <p className="text-muted-foreground">
            {r.organization}
            {r.summary && `. ${r.summary}`}
          </p>
        </Row>
      ))}
    </ol>
  );
};

const Resume = () => {
  const [featured, ...others] = projects;
  return (
    <>
      <Section id="projects" title="Current project">
        <article className="grid gap-x-8 gap-y-4 border-b border-foreground pb-6 pt-3 lg:grid-cols-2">
          <div>
            <h3 className="text-3xl font-bold text-accent md:text-4xl">{featured.title}</h3>
            <p className="mt-1 text-muted-foreground">
              {featured.role} · {featured.status}, {featured.period}
            </p>
          </div>
          <div>
            <p className="leading-relaxed">{featured.description}</p>
            <ol className="num mt-4 flex flex-wrap items-center gap-2 text-sm" aria-label="Signal path">
              {SIGNAL.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">→</span>}
                  <span className="border border-foreground px-2.5 py-1.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </article>
        {others.map((p) => (
          <article key={p.title} className="grid gap-x-8 gap-y-2 border-b border-border py-5 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className="link">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </h3>
              <p className="text-muted-foreground">
                {p.status}, {p.period}
              </p>
            </div>
            <p className="leading-relaxed">{p.description}</p>
          </article>
        ))}
      </Section>

      <Section id="skills" title="Skills">
        <dl>
          {[...skills, { group: "Coursework", items: courses.map((c) => c.name) }].map((s) => (
            <div key={s.group} className="grid gap-x-4 border-b border-border py-3 md:grid-cols-[16rem_1fr]">
              <dt className="font-semibold">{s.group}</dt>
              <dd className="text-muted-foreground">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="Education">
        <ol>
          {education.map((e, i) => (
            <Row key={e.school} n={i + 1} when={e.period}>
              <h3 className="text-xl font-semibold">{e.school}</h3>
              <p className="text-muted-foreground">{e.credential}</p>
            </Row>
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
        <ul className="grid gap-x-8 md:grid-cols-2">
          {credentials.map((c) => (
            <li key={c.name} className="border-b border-border py-3">
              <h3 className="font-semibold">{c.name}</h3>
              <p className="text-sm text-muted-foreground">
                {c.issuer}, {c.date}
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
};

export default Resume;
