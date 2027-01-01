import { Link, useParams } from "react-router-dom";
import { hue } from "@/components/personal/hue";
import PersonalLayout from "@/components/personal/PersonalLayout";
import { projects } from "@/data/personal";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <NotFound />;

  return (
    <PersonalLayout title={p.title}>
      <article className="enter container max-w-3xl py-14 md:py-24">
        <Link to="/#projects" className="text-accent underline-offset-4 hover:underline">
          <span aria-hidden="true">‹</span> All projects
        </Link>
        <p className="mt-10 font-semibold text-muted-foreground">
          {p.role ? `Research · ${p.role}` : "Personal project"} · {p.status}, {p.period}
        </p>
        <h1 className="display sweep mt-3 text-4xl md:text-6xl">{p.title}</h1>
        <p className="mt-6 text-xl leading-relaxed md:text-2xl">{p.description}</p>
        {p.details.map((d, i) => (
          <section key={d.heading} style={hue(i)} className="mt-12 border-t border-border pt-8">
            <h2 className="text-2xl font-semibold">{d.heading}</h2>
            <ul className="rail mt-6 text-lg leading-relaxed text-muted-foreground">
              {d.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-12 text-sm text-muted-foreground">{p.tags.join(", ")}</p>
        {p.href && (
          <a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block text-lg text-accent underline-offset-4 hover:underline"
          >
            Source on GitHub <span aria-hidden="true">›</span>
          </a>
        )}
      </article>
    </PersonalLayout>
  );
};

export default ProjectDetail;
