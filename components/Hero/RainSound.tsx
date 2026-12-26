"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/shared/Icon";
import { hero } from "@/content/site";
import styles from "./Hero.module.css";

// Off until the visitor turns it on. The sound fades with the hero as it scrolls away, and comes back with it.
export default function RainSound() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const sky = buttonRef.current?.closest("section");
    if (!on || !sky) return;
    let rain: { setLevel: (level: number) => void; stop: () => void } | null = null;
    let cancelled = false;
    let level = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        level = Math.min(1, entry.intersectionRect.height / (entry.rootBounds?.height || window.innerHeight));
        rain?.setLevel(level);
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    observer.observe(sky);
    import("@/lib/rain")
      .then(({ startRain }) => {
        if (cancelled) return;
        rain = startRain();
        rain.setLevel(level);
      })
      .catch(() => setOn(false));
    return () => {
      cancelled = true;
      observer.disconnect();
      const ending = rain;
      ending?.setLevel(0);
      window.setTimeout(() => ending?.stop(), 3500);
    };
  }, [on]);

  return (
    <button
      ref={buttonRef}
      type="button"
      className={on ? `${styles.sound} ${styles.soundOn}` : styles.sound}
      aria-label={hero.rainSoundLabel}
      aria-pressed={on}
      title={hero.rainSoundLabel}
      onClick={() => setOn(!on)}
    >
      <Icon name={on ? "soundOn" : "soundOff"} size={24} />
    </button>
  );
}
