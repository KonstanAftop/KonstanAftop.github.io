"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/shared/Icon";
import shared from "@/components/shared/shared.module.css";
import { teaching } from "@/content/site";
import styles from "./Teaching.module.css";

const SECONDS = 3;

// The current photo sits in the middle with its neighbours at the sides. Moves on by itself unless it
// is paused, being dragged, off screen, or the visitor prefers reduced motion. Swipe, click a neighbour or
// use the dots to move by hand.
export default function Slideshow() {
  const { listLabel, photoLabel, pauseLabel, playLabel, slides } = teaching;
  const boxRef = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!boxRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || held || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setSlide((slide + 1) % slides.length), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [slide, paused, held, visible, slides.length]);

  // -1 is the photo on the left, 0 the current one, 1 the one on the right
  const offsetOf = (i: number) => {
    const steps = (i - slide + slides.length) % slides.length;
    return steps > slides.length / 2 ? steps - slides.length : steps;
  };

  const letGo = () => {
    startX.current = null;
    setHeld(false);
  };

  const release = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const moved = startX.current - e.clientX;
    letGo();
    if (Math.abs(moved) > 40) {
      setSlide((slide + Math.sign(moved) + slides.length) % slides.length);
    } else if (Math.abs(moved) < 8) {
      const photo = (e.target as Element).closest<HTMLElement>("[data-slide]");
      if (photo) setSlide(Number(photo.dataset.slide));
    }
  };

  return (
    <div ref={boxRef} role="group" aria-label={listLabel}>
      <div
        className={styles.slides}
        onPointerLeave={letGo}
        onPointerDown={(e) => {
          startX.current = e.clientX;
          setHeld(true);
        }}
        onPointerUp={release}
        onPointerCancel={letGo}
      >
        {slides.map(({ title, detail, picture, position }, i) => (
          <figure
            key={picture.src}
            className={styles.photo}
            data-slide={i}
            data-offset={Math.max(-2, Math.min(2, offsetOf(i)))}
            aria-hidden={i !== slide}
          >
            <Image
              src={picture.src}
              alt={picture.alt}
              fill
              sizes="(max-width: 860px) 84vw, 720px"
              style={{ objectPosition: position }}
              draggable={false}
            />
            <figcaption className={styles.caption}>
              <span className={shared.itemTitle}>{title}</span>
              <span className={shared.itemDetail}>{detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.controls}>
        {slides.map(({ title, picture }, i) => (
          <button
            key={picture.src}
            type="button"
            className={i === slide ? `${styles.dot} ${styles.dotOn}` : styles.dot}
            aria-label={`${photoLabel} ${i + 1}: ${title}`}
            aria-current={i === slide}
            onClick={() => setSlide(i)}
          />
        ))}
        <button
          type="button"
          className={styles.pause}
          aria-label={paused ? playLabel : pauseLabel}
          onClick={() => setPaused(!paused)}
        >
          <Icon name={paused ? "play" : "pause"} size={18} stroke={2.2} />
        </button>
      </div>
    </div>
  );
}
