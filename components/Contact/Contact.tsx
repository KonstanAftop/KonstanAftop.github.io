import Icon from "@/components/shared/Icon";
import Scene from "@/components/shared/Scene";
import { contact, links } from "@/content/site";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <footer id="contact" className={styles.end}>
      <Scene className={styles.scene} readyClassName={styles.ready} />
      <div className={styles.content}>
        <h2 className={styles.heading}>{contact.heading}</h2>
        <div className={styles.links}>
          <a href={`mailto:${links.email}`} className={`${styles.link} ${styles.email}`}>
            <Icon name="mail" size={22} />
            {links.email}
          </a>
          <a href={links.linkedin} className={styles.link}>
            <Icon name="linkedin" size={22} />
            {contact.linkedinLabel}
          </a>
          <a href={links.resume} className={styles.link}>
            <Icon name="resume" size={22} />
            {contact.resumeLabel}
          </a>
        </div>
      </div>
    </footer>
  );
}
