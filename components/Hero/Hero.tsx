import Image from "next/image";
import { hero, links } from "@/content/site";
import Scene from "@/components/shared/Scene";
import RainSound from "./RainSound";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.sky}>
      <Scene
        className={styles.scene}
        readyClassName={styles.ready}
        bodyUrl={hero.character.body}
        eyesUrl={hero.character.eyes}
      />
      <div className={styles.content}>
        <header className={styles.bar}>
          <a href="#top" className={styles.name}>
            {hero.name}
          </a>
          <div className={styles.actions}>
            <RainSound />
            <a href={links.resume} className={styles.resume}>
              {hero.resumeLabel}
            </a>
            <a href="#contact" className={styles.talk}>
              {hero.talkLabel}
            </a>
          </div>
        </header>
        <div className={styles.intro}>
          <p className={styles.role}>{hero.role}</p>
          <h1 className={styles.headline}>{hero.headline}</h1>
          {/* The strip glides without end: the second copy follows the first and is hidden from screen readers */}
          <div className={styles.stack}>
            {[false, true].map((copy) => (
              <ul key={String(copy)} className={styles.tools} aria-label={hero.stackLabel} aria-hidden={copy}>
                {hero.stack.map(({ name, icon, size = 30 }) => (
                  <li key={name} className={styles.tool}>
                    <Image src={icon} alt={name} width={size} height={size} loading="eager" />
                    <span className={styles.tip} aria-hidden="true">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
