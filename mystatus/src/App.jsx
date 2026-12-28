import { lazy, Suspense, useEffect, useState } from "react";
import "./App.css";
import { profile, typingWords } from "./data";
import useTyping from "./useTyping";
import About from "./Components/About";
import Workshops from "./Components/Workshops";
import Timeline from "./Components/Timeline";
import Contact from "./Components/Contact";
import Navbar from "./Components/Navbar";
import SkillsCarousel from "./Components/SkillsCarousel";
import SkillsBackground from "./Components/SkillsBackground";

const GalleryTunnel = lazy(() => import("./Components/GalleryTunnel"));
const Radar = lazy(() => import("./Components/Radar"));
const skills = ["HTML", "CSS3", "JavaScript", "React 19", "Node.js", "Express", "MongoDB"];

export default function App() {
  const [showData, setShowData] = useState(false);
  const [showRadar, setShowRadar] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [radarLeaving, setRadarLeaving] = useState(false);
  const [sweepProgress, setSweepProgress] = useState(null);
  const typed = useTyping(typingWords, 80, 3000);
  const [firstName, ...lastNameParts] = profile.name.split(" ");
  const lastName = lastNameParts.join(" ");

  const finishSweep = () => {
    setRadarLeaving(true);
    window.setTimeout(() => setShowRadar(false), 500);
  };

  useEffect(() => {
    const timer = window.setTimeout(() => setShowData(true), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      {showRadar && (
        <div
          className={`radar-start-screen${radarLeaving ? " is-leaving" : ""}`}
          aria-hidden="true"
        >
          <Suspense fallback={null}>
            <Radar
              color="#fdff00"
              backgroundColor="transparent"
              className="radar-start-screen-canvas"
              onSweepProgress={setSweepProgress}
              onSweepComplete={finishSweep}
            />
          </Suspense>
          <div className="radar-start-screen-progress" aria-hidden="true">
            {sweepProgress === null ? "" : `${sweepProgress}%`}
          </div>
        </div>
      )}
      <main id="home" className="landing-page" aria-hidden={showRadar}>
        <Suspense fallback={<div className="gallery-tunnel-fallback" />}>
          <GalleryTunnel />
        </Suspense>
        <section
          className={`landing-data${showData ? " is-visible" : ""}`}
          aria-hidden={!showData}
        >
          <div className="landing-data-frame">
            <p className="landing-data-kicker">Hi, I'm</p>
            <h1>
              <span className="landing-name-first">{firstName}</span>
              <span className="landing-name-last">{lastName}</span>
            </h1>
            <p className="landing-data-role">
              I build <span className="typed-phrase">{typed}</span>
              <span className="caret" />
            </p>
          </div>
          <a className="landing-explore" href="#projects">
            <span className="landing-explore-mouse" aria-hidden="true" />
            <span className="landing-explore-label">Scroll to explore</span>
          </a>
        </section>
      </main>
      <div className="portfolio-sections" aria-hidden={showRadar}>
        <About />
        <section id="skills" className="section skills-section">
          <div className="skills-background" aria-hidden="true">
            <SkillsBackground />
          </div>
          <div className="skills-content">
            <h2 className="big">
              <span className="section-heading-my">My</span>{" "}
              <span className="section-heading-accent">Skills</span>
            </h2>
            <SkillsCarousel skills={skills} />
          </div>
        </section>
        <Workshops />
        <Timeline />
        <Contact />
      </div>
    </>
  );
}