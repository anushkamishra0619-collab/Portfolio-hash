import { profile, typingWords } from "../data";
import useTyping from "../useTyping";

export default function Hero() {
  const typed = useTyping(typingWords);

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="kicker">Web Developer · CSE student</p>
        <h1>Hi, I'm {profile.name}.</h1>
        <h1 className="muted">
          I build <span className="typed-phrase">{typed}</span>
          <span className="caret" />
        </h1>
      </div>
      <div className="avatar">
        <img src={profile.photo} alt={profile.full} />
      </div>
    </section>
  );
}