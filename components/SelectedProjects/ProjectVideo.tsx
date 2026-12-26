"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** Path without extension: a .webm and an .mp4 are expected next to each other */
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  maxWidth: number;
  className?: string;
};

/** A silent looping demo. Plays only while on screen, and stays still under reduced motion. */
export default function ProjectVideo({ src, poster, alt, width, height, maxWidth, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const update = () => {
      if (visible && !still.matches) video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    still.addEventListener("change", update);
    return () => {
      observer.disconnect();
      still.removeEventListener("change", update);
    };
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      width={width}
      height={height}
      role="img"
      aria-label={alt}
      muted
      loop
      playsInline
      preload="none"
      style={{ maxWidth }}
    >
      <source src={`${src}.webm`} type="video/webm" />
      <source src={`${src}.mp4`} type="video/mp4" />
    </video>
  );
}
