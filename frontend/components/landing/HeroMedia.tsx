"use client";

import { useEffect, useState } from "react";

/**
 * Muted background loop. Mounted only on wide screens without a
 * reduced-motion preference, so nobody else downloads the video.
 */
export function HeroMedia() {
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)"
    );
    const update = () => setPlay(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  if (!play) return null;

  return (
    <video
      className="absolute inset-0 h-full w-full scale-105 object-cover object-center"
      autoPlay
      muted
      loop
      playsInline
      poster="/assets/hero-loop-poster.webp"
      aria-hidden="true"
    >
      <source src="/assets/hero-loop.webm" type="video/webm" />
      <source src="/assets/hero-loop.mp4" type="video/mp4" />
    </video>
  );
}
