import { timeline } from "../data";
import useReveal from "../useReveal";

export default function Timeline() {
  const [ref, shown] = useReveal(0.2);

  return (
    <section id="story" className="section" ref={ref}>
      <h2 className={`big reveal ${shown ? "in" : ""}`}>Let's go back in time.</h2>
      <ol className="timeline">
        {timeline.map((t, i) => (
          <li key={t.year} className={`reveal ${shown ? "in" : ""}`} style={{ "--d": `${i * 150}ms` }}>
            <span className="year">{t.year}</span>
            <div>
              <h4>{t.title}</h4>
              <p>{t.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}