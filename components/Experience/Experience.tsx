import shared from "@/components/shared/shared.module.css";
import { experience } from "@/content/site";
import PlaneIcon from "./PlaneIcon";
import styles from "./Experience.module.css";

// Turns **double stars** into bold. A single bold word never breaks over two lines.
function Rich({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className={part.includes(" ") ? styles.bold : `${styles.bold} ${styles.oneWord}`}>
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

export default function Experience() {
  const { heading, stops } = experience;
  return (
    <section id="experience" className={shared.section}>
      <h2 className={`${shared.heading} ${shared.balance}`}>{heading}</h2>
      <div className={styles.timeline}>
        <span className={styles.route} aria-hidden="true" />
        <ol className={styles.stops}>
          {stops.map(({ role, place, dates, points }, i) => (
            <li key={role} className={styles.stop}>
              {i === stops.length - 1 ? (
                <span className={`${styles.marker} ${styles.plane}`} aria-hidden="true">
                  <PlaneIcon />
                </span>
              ) : (
                <span className={styles.marker} aria-hidden="true">
                  <span className={styles.ring} />
                </span>
              )}
              <h3 className={styles.role}>{role}</h3>
              <p className={styles.place}>{place}</p>
              <p className={styles.dates}>{dates}</p>
              <ul className={styles.points}>
                {points.map((point) => (
                  <li key={point}>
                    <Rich text={point} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
