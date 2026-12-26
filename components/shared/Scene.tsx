"use client";

import { useEffect, useRef, useState } from "react";

type Props = { className: string; readyClassName: string; bodyUrl?: string; eyesUrl?: string };

// Hero scene with the character, or the footer scene when no character is given.
// The canvas stays hidden, showing the still picture behind it, until the scene is ready.
export default function Scene({ className, readyClassName, bodyUrl, eyesUrl }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let stop: (() => void) | null = null;
    let cancelled = false;
    // Setting up a scene is heavy, so it waits until the canvas is about to come into view
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("@/lib/scene")
          .then(({ startScene }) => {
            if (!cancelled) stop = startScene(canvas, bodyUrl ?? null, eyesUrl ?? null, () => setReady(true));
          })
          .catch(() => {});
      },
      { rootMargin: "1000px 0px" },
    );
    observer.observe(canvas);
    return () => {
      cancelled = true;
      observer.disconnect();
      stop?.();
    };
  }, [bodyUrl, eyesUrl]);

  return (
    <canvas ref={canvasRef} className={ready ? `${className} ${readyClassName}` : className} aria-hidden="true" />
  );
}
