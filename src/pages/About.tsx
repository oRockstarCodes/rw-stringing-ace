import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import PersonalLayout from "@/components/personal/PersonalLayout";
import { me } from "@/data/personal";

const Row = ({ term, children }: { term: string; children: ReactNode }) => (
  <div className="grid gap-x-8 gap-y-2 border-b border-border py-7 md:grid-cols-[14rem_1fr] md:py-9">
    <dt className="font-semibold">{term}</dt>
    <dd className="max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</dd>
  </div>
);

const About = () => (
  <PersonalLayout title="About">
    <section className="enter container max-w-5xl py-14 md:py-24">
      <h1 className="display max-w-4xl text-4xl sm:text-6xl md:text-7xl">I'm {me.name.split(" ")[0]}.</h1>
      <p className="mt-6 max-w-2xl text-xl leading-snug md:text-2xl">
        A Computer Engineering student at Toronto Metropolitan University, based in Toronto.
      </p>

      <dl className="mt-10 border-t border-foreground/25 md:mt-16">
        <Row term="Outside class">
          I run{" "}
          <Link to="/stringing" className="link text-foreground">
            RW Stringing
          </Link>
          , Mist Window Cleaning, and{" "}
          <Link to="/alpha-prep" className="link text-foreground">
            Alpha Prep Tutoring
          </Link>
          , and I'm VP Finance for Engineers for a Sustainable World at
          TMU.
        </Row>
        <Row term="Course notes">
          I keep them public in{" "}
          <a href="/melon-files/" className="link text-foreground">
            Melon Files
          </a>
          , my course wiki. Writing things up is how I make sure I actually understand them.
        </Row>
        <Row term="Building now">
          Firmware for ECG and respiration sensing with the TMU Photonics Group. More on the{" "}
          <Link to="/projects" className="link text-foreground">
            Projects
          </Link>{" "}
          page.
        </Row>
      </dl>
    </section>
  </PersonalLayout>
);

export default About;
