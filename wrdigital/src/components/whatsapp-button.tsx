"use client";

import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { whatsappHref } from "@/lib/content";

export function WhatsAppButton() {
  const iconRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const icon = iconRef.current;
    if (!icon || prefersReducedMotion()) return;

    const tween = gsap.to(icon, {
      scale: 1.18,
      duration: 0.6,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true,
      repeatDelay: 2.2,
      delay: 2,
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp com a WR Digital"
      className="md:hidden fixed bottom-4 inset-x-4 z-30 flex items-center justify-center gap-2 rounded-full bg-ink text-paper py-3.5 font-medium shadow-[0_10px_30px_-8px_rgba(20,23,26,0.5)] active:opacity-85"
    >
      <span ref={iconRef} className="inline-flex shrink-0">
        <MessageCircle size={18} />
      </span>
      Falar no WhatsApp
    </a>
  );
}
