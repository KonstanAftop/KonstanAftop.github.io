import Image from "next/image";
import Carousel from "@/components/shared/Carousel";
import Frame from "@/components/shared/Frame";
import { otherProjects } from "@/content/site";
import styles from "./OtherProjects.module.css";

export default function OtherProjects() {
  const { heading, listLabel, previousLabel, nextLabel, linkLabel, missingPicture, projects } = otherProjects;
  return (
    <Carousel
      heading={heading}
      listLabel={listLabel}
      previousLabel={previousLabel}
      nextLabel={nextLabel}
      count={projects.length}
    >
      {projects.map(({ title, detail, badge, url, picture }) => (
        <li key={title} className={styles.card}>
          <Frame
            className={picture ? `${styles.shot} ${styles.framed}` : styles.shot}
            picture={picture}
            placeholder={missingPicture}
          />
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.detail}>{detail}</p>
          <div className={styles.foot}>
            <a href={url} target="_blank" rel="noopener" className={styles.link} aria-label={`${title} on GitHub`}>
              <Image src="/assets/icons/github.svg" alt="" width={24} height={24} />
              {linkLabel}
            </a>
            <span className={styles.badge}>{badge}</span>
          </div>
        </li>
      ))}
    </Carousel>
  );
}
