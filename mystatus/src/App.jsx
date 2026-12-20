import { useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Workshops from "./Components/Workshops";
import Timeline from "./Components/Timeline";
import Contact from "./Components/Contact";
import "./App.css";

export default function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  return (
    <>
      <Navbar dark={dark} toggle={() => setDark((d) => !d)} />
      <main>
        <Hero />
        <Workshops />
        <Timeline />
        <Contact />
      </main>
    </>
  );
}