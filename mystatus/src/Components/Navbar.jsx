import { useState } from "react";

const links = [
  ["Home", "home"], ["Workshops", "workshops"], ["My story", "story"], ["Contact", "contact"],
];

export default function Navbar({ dark, toggle }) {
  const [pulled, setPulled] = useState(false);

  const pull = () => {
    setPulled(true);
    toggle();
    setTimeout(() => setPulled(false), 300);
  };

  return (
    <>
      <nav className="navbar">
        <ul>
          {links.map(([label, id]) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <button
        className={`cord ${pulled ? "pulled" : ""}`}
        onClick={pull}
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      >
        <span className="cord-line" />
        <span className="cord-ball" />
      </button>
    </>
  );
}