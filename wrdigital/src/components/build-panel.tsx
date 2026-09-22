"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type Line = { text: string; live?: boolean };

const LINES: Line[] = [
  { text: "$ wr build --cliente=voce" },
  { text: "✓ estrutura definida" },
  { text: "✓ layout responsivo" },
  { text: "✓ velocidade otimizada" },
  { text: "✓ SEO configurado" },
  { text: "site no ar", live: true },
];

export function BuildPanel() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll<HTMLElement>("[data-line]");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(items, { opacity: 0, y: 6 });
    const tl = gsap.timeline({ delay: 0.4 });
    tl.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.35,
      stagger: 0.35,
      ease: "power2.out",
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="rounded-2xl bg-panel text-panel-text p-6 sm:p-7 shadow-[0_20px_60px_-20px_rgba(20,23,26,0.45)] w-full max-w-md"
    >
      <div className="flex items-center gap-1.5 mb-5">
        <span className="size-2.5 rounded-full bg-[#ff5f56]" />
        <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
        <span className="size-2.5 rounded-full bg-[#27c93f]" />
        <span className="ml-3 font-mono text-xs text-panel-text/50">
          wrdigital.com.br
        </span>
      </div>
      <div className="font-mono text-sm space-y-2.5">
        {LINES.map((line) => (
          <p
            key={line.text}
            data-line
            className={
              line.live
                ? "flex items-center gap-2 text-brand-lime font-semibold"
                : line.text.startsWith("✓")
                ? "text-panel-text/90"
                : "text-panel-text/60"
            }
          >
            {line.live && (
              <span className="size-1.5 rounded-full bg-brand-lime" aria-hidden="true" />
            )}
            {line.text}
          </p>
        ))}
      </div>
    </div>
  );
}
