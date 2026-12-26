import Frame from "@/components/shared/Frame";
import shared from "@/components/shared/shared.module.css";
import { internationalExposure } from "@/content/site";
import styles from "./InternationalExposure.module.css";

export default function InternationalExposure() {
  const { heading, missingPicture, modulesLabel, items } = internationalExposure;
  return (
    <section id="exposure" className={`${shared.section} ${shared.last}`}>
      <h2 className={`${shared.heading} ${shared.balance}`}>{heading}</h2>
      <ul className={styles.trips}>
        {items.map(({ title, year, modules, color, picture }) => (
          <li key={title}>
            <Frame className={styles.photo} picture={picture} placeholder={missingPicture} color={color} />
            <h3 className={shared.itemTitle}>{title}</h3>
            <p className={shared.itemDetail}>{year}</p>
            <ul className={styles.modules} aria-label={modulesLabel}>
              {modules.map((module, i) => (
                <li key={i}>{module}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
