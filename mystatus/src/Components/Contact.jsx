import { useState } from "react";
import { FaGithub, FaLinkedin, FaRegEnvelope } from "react-icons/fa";
import { SiVercel } from "react-icons/si";
import { profile } from "../data";
import useReveal from "../useReveal";
import CipherReach from "./CipherReach";

export default function Contact() {
  const [ref, shown] = useReveal();
  const [copyStatus, setCopyStatus] = useState("");
  const email = "anushkamishra0619@gmail.com";

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable");
      }
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email copied");
    } catch {
      setCopyStatus("Unable to copy email");
    }
  };

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className="contact-cipher-background" aria-hidden="true">
        <CipherReach
          background="#080a09"
          glyphColor="#e9b27b"
          accent="#f5742b"
          accentAmount={28}
          columns={64}
          scale={88}
          offsetY={2}
        />
      </div>
      <div className="contact-content">
        <div className="contact-copy">
          <p className={`contact-kicker reveal ${shown ? "in" : ""}`}>
          </p>
          <h2 className={`contact-title reveal ${shown ? "in" : ""}`}>
            <span>Have an idea?</span>
            <span>Let's build something great.</span>
          </h2>
          <p className={`contact-description reveal ${shown ? "in" : ""}`} style={{ "--d": "150ms" }}>
            I&apos;m always open to exciting projects, collaborations, learning opportunities, and
            connecting with people who love building things.
          </p>
        </div>
        <div className={`contact-links reveal ${shown ? "in" : ""}`} style={{ "--d": "300ms" }}>
          <article className="contact-card contact-email-card">
            <p className="contact-card-label"><FaRegEnvelope aria-hidden="true" /> Email</p>
            <a className="contact-card-value contact-email-value" href={`mailto:${email}`}>{email}</a>
            <div className="contact-email-actions">
              <a className="contact-send-email" href={`mailto:${email}`}>Send email</a>
              <button type="button" onClick={copyEmail}>Copy address</button>
            </div>
            <span className="contact-copy-status" aria-live="polite">{copyStatus}</span>
          </article>
          <a className="contact-card" href={profile.github} target="_blank" rel="noreferrer">
            <p className="contact-card-label"><FaGithub aria-hidden="true" /> GitHub</p>
            <span className="contact-card-value">@anushkamishra0619-collab</span>
            <span className="contact-card-action">Explore repositories <span aria-hidden="true">↗</span></span>
          </a>
          <a className="contact-card" href={profile.linkedin} target="_blank" rel="noreferrer">
            <p className="contact-card-label"><FaLinkedin aria-hidden="true" /> LinkedIn</p>
            <span className="contact-card-value">Anushka Mishra</span>
            <span className="contact-card-action">Connect professionally <span aria-hidden="true">↗</span></span>
          </a>
          <a className="contact-card" href={profile.vercel} target="_blank" rel="noreferrer">
            <p className="contact-card-label"><SiVercel aria-hidden="true" /> Vercel</p>
            <span className="contact-card-value">Portfolio &amp; projects</span>
            <span className="contact-card-action">Explore my work <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </div>
    </section>
  );
}