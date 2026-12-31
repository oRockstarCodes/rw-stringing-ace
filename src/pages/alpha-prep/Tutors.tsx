import { useEffect } from "react";
import { Link } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import { alphaPrep, courseGroups, tutors } from "@/data/alpha-prep";
import mark from "@/assets/alpha-prep/mark.svg";
import "./alpha-prep.css";

const Tutors = () => {
  useEffect(() => {
    document.title = `About the tutors | ${alphaPrep.name}`;
  }, []);

  return (
    <div className="alpha">
      <ScrollToTop />

      <header className="alpha-wrap alpha-header">
        <Link to="/alpha-prep" className="alpha-brand">
          <img src={mark} alt="" width={44} height={44} />
          {alphaPrep.name}
        </Link>
        <nav aria-label="Alpha Prep">
          <a href="/alpha-prep#courses">Courses</a>
          <a href="/alpha-prep#pricing">Pricing</a>
          <Link to="/alpha-prep/tutors" aria-current="page">Tutors</Link>
          <a href="/alpha-prep#contact">Contact</a>
        </nav>
      </header>

      <main className="alpha-wrap alpha-tutors">
        <h1>About the tutors</h1>
        {tutors.map((tutor) => (
          <article key={tutor.name} className="alpha-tutor">
            <h2>{tutor.name}</h2>
            <p className="alpha-tutor-role">{tutor.role}</p>
            {tutor.about.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <h3>Courses taught</h3>
            <ul className="alpha-tutor-courses">
              {courseGroups
                .flatMap((group) => group.courses)
                .filter((course) => tutor.courses.includes(course.code))
                .map((course) => (
                  <li key={course.code}>
                    <span>{course.name}</span>
                    <span>{course.code}</span>
                  </li>
                ))}
            </ul>
            {tutor.links.length > 0 && (
              <p className="alpha-tutor-links">
                {tutor.links.map((link) => (
                  <a key={link.href} href={link.href} className="alpha-link">
                    {link.label}
                  </a>
                ))}
              </p>
            )}
          </article>
        ))}
        <p className="alpha-actions">
          <a href="/alpha-prep#contact" className="alpha-button">
            Request tutoring
          </a>
        </p>
      </main>

      <footer className="alpha-wrap alpha-footer">
        <p>
          © {new Date().getFullYear()} {alphaPrep.name} · <Link to="/">rwangqz.ca</Link>
        </p>
      </footer>
    </div>
  );
};

export default Tutors;
