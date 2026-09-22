"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { services } from "@/lib/content";

export function ServicesSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    const dots = dotsRef.current;
    if (!wrapper || !track) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      },
      () => {
        // Native horizontal scroll is the accessible fallback (see wrapper's
        // lg:overflow-x-auto); once this matches, GSAP takes over the scrolling.
        gsap.set(wrapper, { overflow: "hidden" });
        const distance = track.scrollWidth - wrapper.clientWidth;
        const dotEls = dots ? Array.from(dots.children) : [];

        const tween = gsap.to(track, {
          x: -distance,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: () => `+=${distance}`,
            scrub: 0.6,
            pin: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (!dotEls.length) return;
              const active = Math.round(self.progress * (dotEls.length - 1));
              dotEls.forEach((dot, i) =>
                gsap.set(dot, { opacity: i === active ? 1 : 0.25 })
              );
            },
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-24 pb-6 flex items-end justify-between gap-6">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight max-w-md">
          O que a gente entrega
        </h2>
        <Link
          href="/servicos"
          className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-ink-soft transition-colors shrink-0"
        >
          Ver todos
          <ArrowRight size={16} />
        </Link>
      </div>

      <div
        ref={wrapperRef}
        className="lg:h-screen lg:flex lg:flex-col lg:justify-center lg:overflow-x-auto lg:[scrollbar-width:none]"
      >
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-5 px-5 sm:px-8 lg:pl-8 lg:pr-[10vw] lg:w-max"
        >
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/servicos/${service.slug}`}
              className="group bg-paper-raised border border-line rounded-2xl p-7 sm:p-8 hover:bg-paper transition-colors flex flex-col w-full lg:w-[380px] shrink-0"
            >
              <h3 className="font-display text-xl font-semibold mb-3">{service.name}</h3>
              <p className="text-sm text-ink-soft mb-6 flex-1">{service.summary}</p>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                Saiba mais
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <div ref={dotsRef} className="hidden lg:flex items-center gap-2 pl-8 mt-8">
          {services.map((service) => (
            <span
              key={service.slug}
              className="size-1.5 rounded-full bg-ink transition-opacity"
              style={{ opacity: 0.25 }}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
