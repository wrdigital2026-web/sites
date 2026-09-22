"use client";

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function Marquee({
  items,
  speed = 40,
}: {
  items: string[];
  speed?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    if (prefersReducedMotion()) return;

    const width = track.scrollWidth / 2;
    const tween = gsap.to(track, {
      x: -width,
      duration: width / speed,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, [speed]);

  const content = (
    <>
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-4 sm:gap-6">
          <span className="font-display text-2xl sm:text-4xl font-semibold text-panel-text/90 whitespace-nowrap">
            {item}
          </span>
          <span className="size-2 rounded-full bg-brand-lime shrink-0" aria-hidden="true" />
        </span>
      ))}
    </>
  );

  return (
    <div className="overflow-hidden bg-panel py-6 sm:py-8">
      <div ref={trackRef} className="flex gap-4 sm:gap-6 w-max will-change-transform">
        <div className="flex gap-4 sm:gap-6">{content}</div>
        <div className="flex gap-4 sm:gap-6" aria-hidden="true">
          {content}
        </div>
      </div>
    </div>
  );
}
