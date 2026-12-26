"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import shared from "./shared.module.css";
import styles from "./Carousel.module.css";

type Props = {
  id?: string;
  heading: string;
  listLabel: string;
  previousLabel: string;
  nextLabel: string;
  count: number;
  children: React.ReactNode;
};

// Scroll positions the row can rest at: one per card, until the last card is in view
function stopsOf(row: HTMLElement) {
  const inset = parseFloat(getComputedStyle(row).paddingLeft) || 0;
  const end = row.scrollWidth - row.clientWidth;
  const stops: number[] = [];
  for (const card of [...row.children] as HTMLElement[]) {
    const left = card.offsetLeft - inset;
    if (left >= end - 8) {
      stops.push(end);
      break;
    }
    stops.push(left);
  }
  return stops;
}

function nearest(row: HTMLElement) {
  const stops = stopsOf(row);
  const distance = (i: number) => Math.abs(stops[i] - row.scrollLeft);
  return stops.reduce((best, _, i) => (distance(i) < distance(best) ? i : best), 0);
}

function scrollToStop(row: HTMLElement, index: number) {
  const stops = stopsOf(row);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  row.scrollTo({
    left: stops[Math.max(0, Math.min(stops.length - 1, index))],
    behavior: calm ? "auto" : "smooth",
  });
}

// Scroll-snap row with arrow buttons, dots and mouse drag. Touch swipes are native scrolling.
export default function Carousel({ id, heading, listLabel, previousLabel, nextLabel, count, children }: Props) {
  const rowRef = useRef<HTMLUListElement>(null);
  const [slide, setSlide] = useState(0);
  const [stops, setStops] = useState(count);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let from: { x: number; left: number; slide: number } | null = null;
    let timer = 0;
    let dragged = false;

    const down = (e: PointerEvent) => {
      dragged = false;
      if (e.pointerType === "mouse" && e.button === 0) {
        from = { x: e.clientX, left: row.scrollLeft, slide: nearest(row) };
      }
    };
    const move = (e: PointerEvent) => {
      if (!from) return;
      clearTimeout(timer);
      row.style.scrollSnapType = "none";
      row.style.cursor = "grabbing";
      row.scrollLeft = from.left - (e.clientX - from.x);
    };
    const up = (e: PointerEvent) => {
      if (!from) return;
      const moved = from.x - e.clientX;
      const start = from.slide;
      from = null;
      row.style.cursor = "";
      const snapBack = () => {
        row.style.scrollSnapType = "";
      };
      if (Math.abs(moved) <= 5) return snapBack();
      dragged = true;
      // A short drag of more than 60 px still moves to the next card
      const now = nearest(row);
      scrollToStop(row, now + (Math.abs(moved) > 60 && start === now ? Math.sign(moved) : 0));
      timer = window.setTimeout(snapBack, 500);
    };

    // Letting go of a drag on top of a link must not open it
    const click = (e: MouseEvent) => {
      if (dragged) e.preventDefault();
      dragged = false;
    };

    // Without this the browser drags the link or picture itself and the row gets stuck
    const noNativeDrag = (e: DragEvent) => e.preventDefault();

    row.addEventListener("dragstart", noNativeDrag);
    row.addEventListener("pointerdown", down);
    row.addEventListener("click", click, true);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      clearTimeout(timer);
      row.removeEventListener("dragstart", noNativeDrag);
      row.removeEventListener("pointerdown", down);
      row.removeEventListener("click", click, true);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  // How many stops there are depends on how many cards fit
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const observer = new ResizeObserver(() => {
      setStops(stopsOf(row).length);
      setSlide(nearest(row));
    });
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  const step = (by: number) => rowRef.current && scrollToStop(rowRef.current, slide + by);

  return (
    <section id={id} className={styles.section}>
      <div className={styles.top}>
        <h2 className={shared.heading}>{heading}</h2>
        <div className={styles.arrows}>
          <button type="button" aria-label={previousLabel} disabled={slide === 0} onClick={() => step(-1)}>
            <Icon name="previous" stroke={2.2} />
          </button>
          <button type="button" aria-label={nextLabel} disabled={slide >= stops - 1} onClick={() => step(1)}>
            <Icon name="next" stroke={2.2} />
          </button>
        </div>
      </div>
      <ul
        ref={rowRef}
        className={styles.slides}
        tabIndex={0}
        aria-label={listLabel}
        onScroll={(e) => setSlide(nearest(e.currentTarget))}
      >
        {children}
      </ul>
      <div className={styles.dots} aria-hidden="true">
        {Array.from({ length: stops }, (_, i) => (
          <span key={i} className={i === slide ? `${styles.dot} ${styles.dotOn}` : styles.dot} />
        ))}
      </div>
    </section>
  );
}
