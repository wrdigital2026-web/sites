"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

export function TestimonialsTrack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const cards = Array.from(el.children).filter(
      (child) => !child.hasAttribute("aria-hidden")
    );
    gsap.set(cards, { opacity: 0, x: 24 });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap
          .timeline()
          .to(cards, { opacity: 1, x: 0, duration: 0.7, stagger: 0.12, ease: "power3.out" })
          .to(el, { scrollLeft: 64, duration: 0.5, ease: "power2.out" }, "-=0.1")
          .to(el, { scrollLeft: 0, duration: 0.5, ease: "power2.inOut" });
      },
    });

    return () => trigger.kill();
  }, []);

  return (
    <div
      ref={ref}
      className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none]"
    >
      {children}
    </div>
  );
}
