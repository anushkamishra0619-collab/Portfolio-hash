import { useState } from "react";
import { projects } from "../data";
import useReveal from "../useReveal";
import Snowfall from "./Snowfall";

export default function Workshops() {
  const [ref, shown] = useReveal();
  const [activeIndex, setActiveIndex] = useState(0);

  const moveProject = (direction) => {
    setActiveIndex((index) => (index + direction + projects.length) % projects.length);
  };

  const handleCarouselKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveProject(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveProject(1);
    }
  };

  return (
    <section id="projects" className="section projects-section" ref={ref}>
      <div className="projects-snowfall" aria-hidden="true">
        <Snowfall />
      </div>
      <div className="projects-content">
        <h2 className={`big reveal ${shown ? "in" : ""}`}>My Projects</h2>
        <div
          className="project-carousel"
          role="region"
          aria-label="Vercel projects"
          tabIndex={0}
          onKeyDown={handleCarouselKeyDown}
        >
          <div className="project-carousel-stage">
            {projects.map((project, index) => {
              let offset = index - activeIndex;
              if (offset > projects.length / 2) offset -= projects.length;
              if (offset < -projects.length / 2) offset += projects.length;
              const distance = Math.abs(offset);
              const isVisible = distance <= 2;

              return (
                <article
                  className={`project-slide${offset === 0 ? " is-active" : ""}`}
                  key={project.name}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${projects.length}: ${project.name}`}
                  aria-hidden={!isVisible}
                  style={{
                    transform: `translate(-50%, -50%) translateX(${offset * 66}%) translateZ(-${distance * 125}px) rotateY(${-offset * 25}deg) scale(${1 - distance * 0.14})`,
                    opacity: isVisible ? 1 : 0,
                    zIndex: projects.length - distance,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                >
                  <p className="project-slide-index">
                    Project {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </p>
                  <h3>{project.name}</h3>
                  <p className="project-domain">{project.url.replace("https://", "")}</p>
                  {offset === 0 && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-open"
                    >
                      Open on Vercel
                    </a>
                  )}
                </article>
              );
            })}
          </div>
          <div className="project-carousel-controls">
            <button type="button" onClick={() => moveProject(-1)} aria-label="Previous project">
              Previous
            </button>
            <span aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => moveProject(1)} aria-label="Next project">
              Next
            </button>
          </div>
        </div>
      </div>
      <a className="landing-explore projects-explore" href="#story">
        <span className="landing-explore-mouse" aria-hidden="true" />
        <span className="landing-explore-label">Scroll to explore</span>
      </a>
    </section>
  );
}