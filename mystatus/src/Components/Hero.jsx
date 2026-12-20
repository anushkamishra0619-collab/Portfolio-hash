import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiVercel } from "react-icons/si";
import { profile, typingWords } from "../data";
import useTyping from "../hooks/useTyping";

export default function Hero() {
  const typed = useTyping(typingWords);

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="kicker">Web developer · CSE student</p>
        <h1>Hi, I'm {profile.name}.</h1>
        <h1 className="muted">
          I build {typed}
          <span className="caret" />
        </h1>
        <div className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href={profile.vercel} target="_blank" rel="noreferrer" aria-label="Vercel"><SiVercel /></a>
        </div>
      </div>
      <div className="avatar">
        <img src={profile.photo} alt={profile.full} />
      </div>
    </section>
  );
}