import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { portfolio, whatsappHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfólio",
  description:
    "Veja projetos de sites institucionais, landing pages e lojas virtuais que a WR Digital já entregou para empresas de diferentes segmentos.",
};

export default function PortfolioPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20 pb-12">
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight max-w-xl mb-6">
          Projetos que já entregamos
        </h1>
        <p className="text-lg text-ink-soft max-w-xl">
          Cada projeto começa com um objetivo de negócio, não com um molde
          pronto. Alguns exemplos do que já construímos.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-16 sm:pb-24">
        <Reveal stagger className="border-t border-line">
          {portfolio.map((project) =>
            project.href ? (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-6 border-b border-line hover:pl-2 transition-[padding]"
              >
                <span className="font-display text-xl font-semibold sm:w-64 shrink-0">
                  {project.name}
                </span>
                <span className="text-sm text-ink-soft flex-1">{project.description}</span>
                <span className="hidden sm:inline text-xs text-ink-soft/60 w-32 shrink-0">
                  {project.category}
                </span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-ink-soft/60 group-hover:text-ink transition-colors"
                />
              </a>
            ) : (
              <div
                key={project.name}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-6 border-b border-line"
              >
                <span className="font-display text-xl font-semibold sm:w-64 shrink-0">
                  {project.name}
                </span>
                <span className="text-sm text-ink-soft flex-1">{project.description}</span>
                <span className="hidden sm:inline text-xs text-ink-soft/60 w-32 shrink-0">
                  {project.category}
                </span>
                <span className="text-xs text-ink-soft/50 shrink-0">Privado</span>
              </div>
            )
          )}
        </Reveal>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-6">
            O próximo projeto no portfólio pode ser o seu.
          </h2>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-ink text-paper px-6 py-3.5 font-medium hover:opacity-85 transition-opacity"
          >
            Iniciar uma nova história
          </a>
        </div>
      </div>
    </div>
  );
}
