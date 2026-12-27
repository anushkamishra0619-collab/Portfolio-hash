import { profile } from "../data";
import useReveal from "../useReveal";

export default function About() {
  const [ref, shown] = useReveal(0.2);
  const [firstName, ...lastNameParts] = profile.name.split(" ");
  const lastName = lastNameParts.join(" ");

  return (
    <section id="about" className="section about-section" ref={ref}>
      <div className="about-layout">
        <div className="about-copy">
          <p className={`about-kicker reveal ${shown ? "in" : ""}`}>01 / About me</p>
          <h2 className={`about-name reveal ${shown ? "in" : ""}`}>
            <span>{firstName}</span>
            <span>{lastName}</span>
          </h2>
          <p className={`about-role reveal ${shown ? "in" : ""}`} style={{ "--d": "100ms" }}>
            Frontend Developer &amp; Computer Science Student
          </p>
          <div className={`about-description reveal ${shown ? "in" : ""}`} style={{ "--d": "180ms" }}>
            <p>
              I&apos;m a Computer Science Engineering student at AKGEC with a strong interest in
              frontend development and building thoughtful digital experiences.
            </p>
            <p>
              I enjoy turning ideas into responsive, interactive interfaces. Working with React
              and JavaScript lets me bring problem-solving and visual design together.
            </p>
            <p>
              I&apos;m always learning, experimenting, and building projects that help me grow as a
              developer.
            </p>
          </div>
          <div className={`about-facts reveal ${shown ? "in" : ""}`} style={{ "--d": "260ms" }}>
            <div>
              <span>Study</span>
              <strong>Computer Science Engineering</strong>
            </div>
            <div>
              <span>Focus</span>
              <strong>Frontend · Responsive UI</strong>
            </div>
            <div>
              <span>Core stack</span>
              <strong>React · JavaScript · Node.js</strong>
            </div>
          </div>
        </div>
        <aside className={`about-card-wrap reveal ${shown ? "in" : ""}`} style={{ "--d": "180ms" }}>
          <div className="about-orbit" aria-hidden="true" />
          <div className="about-card">
            <p className="about-card-kicker">Computer Science · Developer</p>
            <div className="about-monogram" aria-hidden="true">AM</div>
            <p className="about-card-caption">
              Creating thoughtful interfaces and learning through every build.
            </p>
            <div className="about-card-stats">
              <div><strong>07</strong><span>Portfolio projects</span></div>
              <div><strong>JS</strong><span>Always learning</span></div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
