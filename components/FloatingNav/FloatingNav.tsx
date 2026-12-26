"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/shared/Icon";
import { nav } from "@/content/site";
import styles from "./FloatingNav.module.css";

export default function FloatingNav() {
  const [current, setCurrent] = useState(nav[0].id);
  const [clicked, setClicked] = useState<string | null>(null);

  useEffect(() => {
    const track = () => {
      let now = nav[0].id;
      for (const { id } of nav.slice(1)) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.45) now = id;
      }
      const page = document.documentElement;
      if (window.scrollY + window.innerHeight >= page.scrollHeight - 2) now = nav[nav.length - 1].id;
      setCurrent(now);
    };
    window.addEventListener("scroll", track, { passive: true });
    track();
    return () => window.removeEventListener("scroll", track);
  }, []);

  // The phone bar has fewer items, so it lights up the last one it has at or before the current section
  const phoneCurrent = nav.slice(0, nav.findIndex(({ id }) => id === current) + 1).findLast((item) => !item.desktopOnly)?.id;

  return (
    <nav className={styles.rail} aria-label="Sections">
      <div className={styles.pill}>
        {nav.map(({ id, label, icon, desktopOnly }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={id === current ? "true" : undefined}
            className={[
              styles.link,
              id === current && styles.on,
              id === phoneCurrent && styles.phoneOn,
              desktopOnly && styles.desktopOnly,
              id === clicked && styles.clicked,
            ]
              .filter(Boolean)
              .join(" ")}
            onClick={() => setClicked(id)}
            onPointerLeave={() => setClicked(null)}
          >
            <Icon name={icon} />
            <span className={styles.tip} aria-hidden="true">
              {label}
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}
