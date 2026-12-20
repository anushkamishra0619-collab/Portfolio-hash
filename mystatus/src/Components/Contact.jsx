import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiVercel } from "react-icons/si";
import { profile } from "../data";
import useReveal from "../useReveal";

export default function Contact() {
  const [ref, shown] = useReveal();

  return (
    <section id="contact" className="section contact" ref={ref}>
      <h2 className={`big reveal ${shown ? "in" : ""}`}>Got a project?</h2>
      <h2 className={`big muted reveal ${shown ? "in" : ""}`} style={{ "--d": "150ms" }}>
        Let's build it together.
      </h2>
      <div className="contact-links">
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
        <a href={profile.vercel} target="_blank" rel="noreferrer"><SiVercel /> Vercel</a>
      </div>
    </section>
  );
}