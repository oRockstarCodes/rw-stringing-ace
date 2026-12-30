import { useEffect } from "react";
import { Link } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import { alphaPrep, courseGroups } from "@/data/alpha-prep";
import mark from "@/assets/alpha-prep/mark.png";
import wolf from "@/assets/alpha-prep/wolf.webp";
import wordmark from "@/assets/alpha-prep/wordmark.webp";
import doodles from "@/assets/alpha-prep/doodles.webp";
import InquiryForm from "./InquiryForm";
import Pricing from "./Pricing";
import { dbAvailable } from "@/alpha-dashboard/db";
import "./alpha-prep.css";

const mailto = `mailto:${alphaPrep.email}?subject=${encodeURIComponent("Tutoring inquiry")}`;
const [emailName, emailHost] = alphaPrep.email.split("@");

// Alpha Prep's one page. It follows the business's flyer: white ground, navy and gold,
// rounded lettering and the wolf running off the right edge.
const AlphaPrep = () => {
  useEffect(() => {
    document.title = alphaPrep.name;
  }, []);

  return (
    <div className="alpha" id="top">
      <ScrollToTop />

      <header className="alpha-wrap alpha-header">
        <a href="#top" className="alpha-brand">
          <img src={mark} alt="" width={44} height={44} />
          {alphaPrep.name}
        </a>
        <nav aria-label="Alpha Prep">
          <a href="#courses">Courses</a>
          <a href="#pricing">Pricing</a>
          <Link to="/alpha-prep/tutors">Tutors</Link>
          <a href="#contact">Contact</a>
          <Link to="/">rwangqz.ca</Link>
        </nav>
      </header>

      <main>
        <section className="alpha-hero">
          <img className="alpha-wolf" src={wolf} alt="" width={915} height={1600} />
          <div className="alpha-wrap">
            <h1>
              Need <br />
              tutoring?
            </h1>
            <p className="alpha-lede">
              We offer all <strong>STEM courses</strong>.
            </p>
            <div className="alpha-actions">
              <a href={mailto} className="alpha-button">
                Email us
              </a>
              <a href="#courses" className="alpha-link">
                See the courses
              </a>
            </div>
          </div>
        </section>

        <section id="courses" className="alpha-courses">
          <div className="alpha-wrap">
            <h2>Courses</h2>
            <p className="alpha-courses-intro">Ontario Grades 9 to 12. Open a course to see what it covers.</p>
            <div className="alpha-columns">
              {courseGroups.map((group) => (
                <div key={group.subject}>
                  <h3>{group.subject}</h3>
                  <ul>
                    {group.courses.map((course) => (
                      <li key={course.code}>
                        <details>
                          <summary>
                            <span>{course.name}</span>
                            <span className="alpha-code">{course.code}</span>
                          </summary>
                          <div className="alpha-detail">
                            <p>
                              Grade {course.grade}. {course.about}
                            </p>
                            <ul>
                              {course.units.map((unit) => (
                                <li key={unit}>{unit}</li>
                              ))}
                            </ul>
                          </div>
                        </details>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="alpha-more">
              And more! <a href="#contact">Ask about your course.</a>
            </p>
          </div>
        </section>

        <Pricing />

        <section id="contact" className="alpha-contact">
          <div className="alpha-wrap">
            <img src={doodles} alt="" width={725} height={395} loading="lazy" />
            {dbAvailable && (
              <>
                <h2>Request tutoring</h2>
                <InquiryForm />
              </>
            )}
            <h2>Contact us at</h2>
            {/* <wbr> lets the address break at the @ on narrow phones */}
            <a href={mailto} className="alpha-email">
              {emailName}
              <wbr />@{emailHost}
            </a>
          </div>
        </section>
      </main>

      <footer className="alpha-wrap alpha-footer">
        <img src={wordmark} alt={alphaPrep.name} width={1115} height={325} loading="lazy" />
        <p>
          © {new Date().getFullYear()} {alphaPrep.name} · <Link to="/">rwangqz.ca</Link>
          {dbAvailable && (
            <>
              {" · "}
              <Link to="/alpha-prep/dashboard">Tutor sign in</Link>
            </>
          )}
        </p>
      </footer>
    </div>
  );
};

export default AlphaPrep;
