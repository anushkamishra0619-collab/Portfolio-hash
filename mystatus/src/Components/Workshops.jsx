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
        <div className={`projects-heading reveal ${shown ? "in" : ""}`}>
          <h2 className="big"><span className="projects-heading-my">My</span> <span className="projects-heading-projects">Projects</span></h2>
          <p className="projects-heading-description">
            Every project is an opportunity to learn, to figure out problems and challenges, to invent and reinvent.
          </p>
        </div>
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
              const domain = project.url.replace("https://", "").replace(/\/$/, "");

              return (
                <article
                  className={`project-slide${offset === 0 ? " is-active" : ""}`}
                  key={project.name}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${projects.length}: ${project.name}`}
                  aria-hidden={!isVisible}
                  style={{
                  transform: `translate(-50%, -50%) translateX(${offset * 78}%) translateZ(-${distance * 145}px) rotateY(${-offset * 22}deg) scale(${1 - distance * 0.12})`,
                    opacity: isVisible ? 1 : 0,
                    zIndex: projects.length - distance,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                >
                  <div className="project-preview">
                  <div className="project-preview-bar">
                    <span />
                    <span />
                    <span />
                    <small>{domain}</small>
                  </div>
                  <iframe
                    src={project.url}
                    title={`${project.name} preview`}
                    loading={offset === 0 ? "eager" : "lazy"}
                    tabIndex={-1}
                  />
                  <div className="project-preview-shade" />
                  </div>
                  <p className="project-slide-index">
                    Project {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                  </p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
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
          <div className="project-detail" aria-live="polite">
            <div className="project-detail-index">/ {String(activeIndex + 1).padStart(2, "0")}</div>
            <div className="project-detail-copy">
              <p>{projects[activeIndex].category}</p>
              <h3>{projects[activeIndex].name}</h3>
              <p>{projects[activeIndex].description}</p>
              <div className="project-detail-actions">
                {projects[activeIndex].tags.map((tag) => <span key={tag}>{tag}</span>)}
                <a href={projects[activeIndex].url} target="_blank" rel="noopener noreferrer">
                  View project
                </a>
              </div>
            </div>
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
    </section>
  );
}