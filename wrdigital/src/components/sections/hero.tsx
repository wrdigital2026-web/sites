"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { BuildPanel } from "@/components/build-panel";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { whatsappHref } from "@/lib/content";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const strokeRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.set(".hero-line", { opacity: 0, y: 28 });
      gsap.set(".hero-fade", { opacity: 0, y: 14 });

      const tl = gsap.timeline({ delay: 0.1 });
      tl.to(".hero-line", { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out" }).to(
        ".hero-fade",
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" },
        "-=0.45"
      );

      const stroke = strokeRef.current;
      if (stroke) {
        const length = stroke.getTotalLength();
        gsap.set(stroke, { strokeDasharray: length, strokeDashoffset: length });
        tl.to(stroke, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, "-=0.3");
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-24 pb-16 sm:pb-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center"
    >
      <div>
        <h1 className="font-display text-[2.5rem] leading-[1.05] sm:text-6xl sm:leading-[1.03] font-bold tracking-tight mb-6">
          <span className="hero-line block">Sites rápidos.</span>
          <span className="hero-line relative inline-block">
            Marcas que vendem.
            <svg
              className="absolute left-0 -bottom-1 w-full h-3"
              viewBox="0 0 300 12"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                ref={strokeRef}
                d="M2 8 C 80 2, 220 2, 298 8"
                fill="none"
                stroke="var(--brand-lime)"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          <span className="hero-line block">Zero modelo pronto.</span>
        </h1>
        <p className="hero-fade text-lg text-ink-soft max-w-md mb-9">
          Site, loja virtual, tráfego pago e social media — sob o mesmo teto.
        </p>
        <div className="hero-fade flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-paper px-6 py-3.5 font-medium hover:opacity-85 transition-opacity"
          >
            Fale conosco
          </a>
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 font-medium text-ink hover:bg-paper-raised transition-colors"
          >
            Ver portfólio
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="hero-fade flex justify-center lg:justify-end">
        <BuildPanel />
      </div>
    </section>
  );
}
