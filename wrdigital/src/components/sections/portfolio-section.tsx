import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { portfolio } from "@/lib/content";

export function PortfolioSection() {
  return (
    <section className="bg-panel text-panel-text">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex items-end justify-between gap-6 mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight max-w-md">
            Projetos que já entregamos
          </h2>
          <Link
            href="/portfolio"
            className="hidden sm:inline-flex items-center gap-2 text-sm font-medium hover:text-panel-text/70 transition-colors shrink-0"
          >
            Ver tudo
            <ArrowRight size={16} />
          </Link>
        </div>

        <Reveal stagger as="div" className="border-t border-panel-line">
          {portfolio.slice(0, 6).map((project) =>
            project.href ? (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-6 border-b border-panel-line hover:pl-2 transition-[padding]"
              >
                <span className="font-display text-xl font-semibold sm:w-64 shrink-0">
                  {project.name}
                </span>
                <span className="text-sm text-panel-text/60 flex-1">{project.description}</span>
                <span className="hidden sm:inline text-xs text-panel-text/40 w-32 shrink-0">
                  {project.category}
                </span>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-panel-text/40 group-hover:text-panel-text transition-colors"
                />
              </a>
            ) : (
              <div
                key={project.name}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-6 border-b border-panel-line"
              >
                <span className="font-display text-xl font-semibold sm:w-64 shrink-0">
                  {project.name}
                </span>
                <span className="text-sm text-panel-text/60 flex-1">{project.description}</span>
                <span className="hidden sm:inline text-xs text-panel-text/40 w-32 shrink-0">
                  {project.category}
                </span>
                <span className="text-xs text-panel-text/30 shrink-0">Privado</span>
              </div>
            )
          )}
        </Reveal>
      </div>
    </section>
  );
}
