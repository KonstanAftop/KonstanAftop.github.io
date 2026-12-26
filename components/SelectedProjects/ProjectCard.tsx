import Image from "next/image";
import { Fragment } from "react";
import { selectedProjects } from "@/content/site";
import ProjectVideo from "./ProjectVideo";
import styles from "./SelectedProjects.module.css";

type Props = { project: (typeof selectedProjects.projects)[number]; label: string };

export default function ProjectCard({ project, label }: Props) {
  const { color, title, logos, description, role, link, picture } = project;
  return (
    <li className={styles.card} aria-label={label} style={{ background: color }}>
      <div className={styles.visual}>
        {picture.video ? (
          <ProjectVideo
            className={picture.rounded ? styles.rounded : undefined}
            src={picture.video}
            poster={picture.src}
            alt={picture.alt}
            width={picture.width}
            height={picture.height}
            maxWidth={picture.maxWidth}
          />
        ) : (
          <Image
            className={picture.rounded ? styles.rounded : undefined}
            src={picture.src}
            alt={picture.alt}
            width={picture.width}
            height={picture.height}
            draggable={false}
            style={{ maxWidth: picture.maxWidth }}
          />
        )}
      </div>
      <div className={styles.details}>
        <h3 className={styles.title}>
          {logos.map((logo, i) => (
            <Fragment key={logo.src}>
              {i > 0 && <span>{selectedProjects.logoJoiner}</span>}
              <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} draggable={false} />
            </Fragment>
          ))}
        </h3>
        <p className={styles.description}>{description}</p>
        <p className={styles.role}>
          <strong>{selectedProjects.roleLabel}</strong>
          {role}
        </p>
        <a
          className={styles.link}
          href={link.url}
          target="_blank"
          rel="noopener"
          draggable={false}
          aria-label={`${link.label}: ${title}`}
        >
          {link.label}
        </a>
      </div>
    </li>
  );
}
