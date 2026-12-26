import Image from "next/image";
import { about } from "@/content/site";
import styles from "./About.module.css";

function CircleText({ x, y, title, lines }: { x: number; y: number; title: string; lines: string[] }) {
  return (
    <>
      <text className={styles.circleTitle} x={x} y={y}>
        {title}
      </text>
      {lines.map((line, i) => (
        <text key={line} className={styles.circleLine} x={x} y={y + 27 + i * 21}>
          {line}
        </text>
      ))}
    </>
  );
}

export default function About() {
  const { top, left, right } = about.circles;
  return (
    <section id="about" className={styles.about}>
      <div className={styles.venn}>
        <svg role="img" aria-label={about.diagramLabel} viewBox="0 0 640 596" textAnchor="middle">
          <g className={styles.circles}>
            <circle cx="320" cy="200" r="190" fill="#C5E0FC" />
            <circle cx="207" cy="395" r="190" fill="#C4EEDF" />
            <circle cx="433" cy="395" r="190" fill="#FFE49B" />
          </g>
          <CircleText x={320} y={66} {...top} />
          <CircleText x={124} y={482} {...left} />
          <CircleText x={517} y={482} {...right} />
        </svg>
        <Image className={styles.photo} src={about.photo} alt="" width={315} height={315} />
      </div>
      <div className={styles.text}>
        <h2 className={styles.heading}>
          {about.heading[0]}
          <br />
          {about.heading[1]}
        </h2>
        <div className={styles.facts}>
          {about.facts.map(({ logo, title, lines }) => (
            <div key={title} className={styles.fact}>
              <Image className={styles.logo} src={logo} alt="" width={52} height={52} />
              <div className={styles.factText}>
                <p className={styles.factTitle}>{title}</p>
                <p className={styles.factDetail}>
                  {lines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
