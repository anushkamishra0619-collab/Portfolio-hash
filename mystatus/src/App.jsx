import { lazy, Suspense, useEffect, useState } from "react";
import "./App.css";
import { profile, typingWords } from "./data";
import useTyping from "./useTyping";

const GalleryTunnel = lazy(() => import("./Components/GalleryTunnel"));

export default function App() {
  const [showData, setShowData] = useState(false);
  const typed = useTyping(typingWords, 80, 3000);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowData(true), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="landing-page">
      <Suspense fallback={<div className="gallery-tunnel-fallback" />}>
        <GalleryTunnel />
      </Suspense>
      <section
        className={`landing-data${showData ? " is-visible" : ""}`}
        aria-hidden={!showData}
      >
        <div className="landing-data-frame">
          <p className="landing-data-kicker">Hi, I'm</p>
          <h1>{profile.name}</h1>
          <p className="landing-data-role">
            I build <span className="typed-phrase">{typed}</span>
            <span className="caret" />
          </p>
        </div>
      </section>
    </main>
  );
}