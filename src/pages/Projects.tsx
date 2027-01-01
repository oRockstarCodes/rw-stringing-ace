import { Link } from "react-router-dom";
import PersonalLayout from "@/components/personal/PersonalLayout";
import { projects } from "@/data/personal";

const Projects = () => (
  <PersonalLayout title="Projects">
    <section className="enter container max-w-5xl py-14 md:py-24">
      <h1 className="display text-4xl sm:text-6xl md:text-7xl">Projects</h1>

      <div className="mt-10 border-t border-foreground/25 md:mt-16">
        {projects.map((p) => (
          <article key={p.title} className="grid gap-x-8 gap-y-4 border-b border-border py-10 md:grid-cols-[14rem_1fr] md:py-14">
            <div className="text-sm leading-relaxed text-muted-foreground">
              <p className="font-semibold text-foreground">
                {p.status}, {p.period}
              </p>
              {p.role && <p>{p.role}</p>}
            </div>
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold md:text-4xl">
                <Link to={`/projects/${p.slug}`} className="link">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{p.description}</p>
              <p className="mt-4 text-sm text-muted-foreground">{p.tags.join(", ")}</p>
              {p.href && (
                <p className="mt-4">
                  <a href={p.href} target="_blank" rel="noreferrer" className="link font-medium">
                    Source on GitHub
                  </a>
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  </PersonalLayout>
);

export default Projects;
