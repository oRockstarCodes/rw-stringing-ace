import type { ReactNode } from "react";
import { projects } from "@/data/personal";
import { credentials, education, experience, leadership, skills, type Position } from "@/data/resume";

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  // scroll-mt keeps the heading clear of the fixed header when linked to.
  <section id={id} className="container scroll-mt-20 pt-16 md:scroll-mt-24 md:pt-24">
    <h2 className="display text-3xl sm:text-5xl">{title}</h2>
    <div className="mt-8 border-t border-foreground/25 md:mt-10">{children}</div>
  </section>
);

const Row = ({ label, children }: { label: ReactNode; children: ReactNode }) => (
  <div className="grid gap-x-8 gap-y-3 border-b border-border py-7 md:grid-cols-[14rem_1fr] md:py-9">
    <div className="text-sm leading-relaxed text-muted-foreground">{label}</div>
    <div className="max-w-2xl">{children}</div>
  </div>
);

const Positions = ({ items }: { items: Position[] }) => (
  <>
    {items.map((p) => (
      <Row key={p.organization} label={<p className="font-semibold text-foreground">{p.organization}</p>}>
        <ul className="space-y-6">
          {p.roles.map((r) => (
            <li key={r.title}>
              <h3 className="text-xl font-bold [font-stretch:112%]">{r.title}</h3>
              <p className="mt-1 text-sm tabular-nums text-muted-foreground">{r.period}</p>
              {r.summary && <p className="mt-2 leading-relaxed text-muted-foreground">{r.summary}</p>}
            </li>
          ))}
        </ul>
      </Row>
    ))}
  </>
);

const Resume = () => (
  <>
    <Section id="projects" title="Projects">
      {projects.map((p) => (
        <Row
          key={p.title}
          label={
            <>
              <p className="font-semibold text-foreground">
                {p.status}, {p.period}
              </p>
              {p.role && <p>{p.role}</p>}
            </>
          }
        >
          <h3 className="text-xl font-bold [font-stretch:112%]">
            {p.href ? (
              <a href={p.href} target="_blank" rel="noreferrer" className="link">
                {p.title}
              </a>
            ) : (
              p.title
            )}
          </h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{p.description}</p>
          <p className="mt-2 text-sm text-muted-foreground">{p.tags.join(", ")}</p>
        </Row>
      ))}
    </Section>

    <Section id="skills" title="Skills">
      {skills.map((s) => (
        <Row key={s.group} label={<h3 className="font-semibold text-foreground">{s.group}</h3>}>
          <p className="text-lg leading-relaxed">{s.items.join(", ")}</p>
        </Row>
      ))}
    </Section>

    <Section id="education" title="Education">
      {education.map((e) => (
        <Row key={e.school} label={<p className="tabular-nums">{e.period}</p>}>
          <h3 className="text-xl font-bold [font-stretch:112%]">{e.school}</h3>
          <p className="mt-1 text-muted-foreground">{e.credential}</p>
        </Row>
      ))}
    </Section>

    <Section id="experience" title="Experience">
      <Positions items={experience} />
    </Section>

    <Section id="leadership" title="Leadership">
      <Positions items={leadership} />
    </Section>

    <Section id="certifications" title="Certifications and awards">
      {credentials.map((c) => (
        <Row key={c.name} label={<p className="tabular-nums">{c.date}</p>}>
          <h3 className="font-bold">{c.name}</h3>
          <p className="mt-1 text-muted-foreground">{c.issuer}</p>
        </Row>
      ))}
    </Section>
  </>
);

export default Resume;
