import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { workshops } from "../data";
import useReveal from "../useReveal";

export default function Workshops() {
  const [open, setOpen] = useState(null);
  const [ref, shown] = useReveal();
  const active = workshops.find((w) => w.id === open);

  return (
    <section id="projects" className="section" ref={ref}>
      <h2 className={`big reveal ${shown ? "in" : ""}`}>Projects across different fields</h2>

      <div className="doors">
        {workshops.map((w, i) => (
          <button
            key={w.id}
            className={`door ${open === w.id ? "open" : ""} ${shown ? "in" : ""}`}
            style={{ "--c": w.door, "--d": `${i * 120}ms` }}
            onClick={() => setOpen(open === w.id ? null : w.id)}
            aria-expanded={open === w.id}
          >
            <span className="door-panel"><span className="handle" /></span>
            <span className="door-label">{w.title}</span>
          </button>
        ))}
      </div>

      {active && (
        <div className="workshop" key={active.id}>
          <h3 className="blur-in">{active.title}</h3>
          <p className="lead">{active.blurb}</p>
          <div className="projects">
            {active.projects.map((p) => (
              <article className="project" key={p.name}>
                <h4>{p.name}</h4>
                <p>{p.desc}</p>
                <div className="tags">
                  {p.tech.map((t) => <span key={t}>{t}</span>)}
                </div>
                <a href={p.repo} target="_blank" rel="noreferrer" className="link">
                  <FaGithub /> View code
                </a>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}