import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";

const REASONS = [
  {
    title: "Experiência",
    body: "Mais de 10 anos entre design, desenvolvimento e marketing digital.",
  },
  {
    title: "Um time, todos os serviços",
    body: "Design, dev, tráfego pago e social media sob o mesmo teto.",
  },
  {
    title: "Cliente certo",
    body: "Conectamos sua marca a quem já está procurando por ela.",
  },
  {
    title: "Foco em conversão",
    body: "Cada página existe para transformar visita em contato.",
  },
];

export function WhyUs() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16">
        <Reveal>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-6 max-w-md">
            Motivo pra não terceirizar isso pra qualquer um
          </h2>
          <p className="text-ink-soft max-w-md">
            E de quebra, os sites que entregamos carregam rápido: 97% de
            pontuação média de velocidade de página.
          </p>
        </Reveal>

        <Reveal stagger className="divide-y divide-line border-t border-b border-line">
          {REASONS.map((reason) => (
            <details key={reason.title} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-semibold text-lg">
                {reason.title}
                <Plus
                  size={18}
                  className="shrink-0 transition-transform group-open:rotate-45 text-ink-soft"
                />
              </summary>
              <p className="text-sm text-ink-soft mt-3 max-w-md">{reason.body}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
