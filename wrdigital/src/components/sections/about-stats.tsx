import { Counter } from "@/components/counter";
import { Reveal } from "@/components/reveal";

export function AboutStats() {
  return (
    <section className="bg-panel text-panel-text">
      <Reveal className="mx-auto max-w-4xl px-5 sm:px-8 py-20 sm:py-28">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-6">
          Quem somos
        </h2>
        <p className="font-display text-2xl sm:text-3xl font-medium leading-snug tracking-tight text-panel-text/90">
          Depois de{" "}
          <span className="font-bold text-panel-text tabular-nums">
            <Counter value="10+" />
          </span>{" "}
          anos entre design e marketing digital, sabemos o que funciona:
          sites que aumentam o tráfego em até{" "}
          <span className="font-bold text-brand-lime tabular-nums">
            <Counter value="+60%" />
          </span>{" "}
          e a receita em até{" "}
          <span className="font-bold text-brand-lime tabular-nums">
            <Counter value="+30%" />
          </span>{" "}
          — carregando com{" "}
          <span className="font-bold text-panel-text tabular-nums">
            <Counter value="97%" />
          </span>{" "}
          de velocidade média de página.
        </p>
      </Reveal>
    </section>
  );
}
