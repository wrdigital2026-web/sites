import type { Metadata } from "next";
import { AboutStats } from "@/components/sections/about-stats";
import { WhyUs } from "@/components/sections/why-us";
import { Reveal } from "@/components/reveal";
import { whatsappHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobre nós",
  description:
    "Conheça a WR Digital: agência que une design, tecnologia e marketing para transformar a presença online de pequenas e médias empresas.",
};

export default function SobrePage() {
  return (
    <div>
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20 pb-4">
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight max-w-2xl mb-6">
          Soluções sob medida, não modelo pronto.
        </h1>
        <p className="text-lg text-ink-soft max-w-2xl">
          Presença online é essencial pro crescimento de qualquer negócio —
          quando é construída com estratégia, não só design bonito.
        </p>
      </Reveal>
      <AboutStats />
      <WhyUs />
      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            Bora conversar sobre o seu projeto?
          </h2>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-ink text-paper px-6 py-3.5 font-medium hover:opacity-85 transition-opacity"
          >
            Fale conosco
          </a>
        </div>
      </div>
    </div>
  );
}
