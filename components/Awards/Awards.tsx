import Frame from "@/components/shared/Frame";
import shared from "@/components/shared/shared.module.css";
import { awards } from "@/content/site";
import styles from "./Awards.module.css";

export default function Awards() {
  const { heading, missingPicture, items } = awards;
  return (
    <section id="awards" className={shared.section}>
      <h2 className={`${shared.heading} ${shared.balance}`}>{heading}</h2>
      <ul className={styles.certs}>
        {items.map(({ title, detail, picture }) => (
          <li key={title}>
            <Frame className={styles.certificate} picture={picture} placeholder={missingPicture} />
            <h3 className={shared.itemTitle}>{title}</h3>
            <p className={shared.itemDetail}>{detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
