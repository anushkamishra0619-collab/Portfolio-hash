import { profile, projects } from "../data";
import useReveal from "../useReveal";

export default function About() {
  const [ref, shown] = useReveal(0.2);
  const [firstName, ...lastNameParts] = profile.name.split(" ");
  const lastName = lastNameParts.join(" ");

  return (
    <section id="about" className="section about-section" ref={ref}>
      <div className="about-layout">
        <div className="about-copy">
          <h2 className={`about-name reveal ${shown ? "in" : ""}`}>
            <span>{firstName}</span>
            <span>{lastName}</span>
          </h2>
          <p className={`about-role reveal ${shown ? "in" : ""}`} style={{ "--d": "100ms" }}>
            Full Stack Developer &amp; Computer Science Student
          </p>
          <div className={`about-description reveal ${shown ? "in" : ""}`} style={{ "--d": "180ms" }}>
            <p>
             I'm a Computer Science Engineering student at Ajay Kumar Garg Engineering College, Ghaziabad, passionate about technology, software development, and creating impactful digital experiences.
            </p>
            <p>
              I enjoy transforming ideas into functional, interactive, and user-friendly web applications. From crafting responsive frontend interfaces to building backend functionality, I love exploring every layer of web development.
            </p>
            <p>
             With an interest in React, JavaScript, Python, Data Structures & Algorithms, and Full Stack Development, I'm continuously learning, experimenting, and building projects that solve real-world problems.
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
              <strong>Backened· API Development & Integration</strong>
            </div>
            <div>
              <span>Core stack</span>
              <strong>React · JavaScript · Node.js</strong>
            </div>
          </div>
        </div>
        <aside className={`about-card-wrap reveal ${shown ? "in" : ""}`} style={{ "--d": "180ms" }}>
          <div
            className="about-project-orbit"
            role="img"
            aria-label={`Rotating previews of ${projects.map((project) => project.name).join(", ")}`}
          >
            <div className="about-project-orbit-track" aria-hidden="true">
              {projects.map((project, index) => (
                <div
                  className="about-project-orbit-item"
                  key={project.name}
                  style={{ "--project-angle": `${(index * 360) / projects.length}deg` }}
                >
                  <div className="about-project-orbit-card">
                    <iframe
                      src={project.url}
                      title={`${project.name} project preview`}
                      loading="lazy"
                      tabIndex={-1}
                    />
                    <span>{project.name}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="about-project-orbit-center" aria-hidden="true">
              <span>Web</span>
              <strong>Developer</strong>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
