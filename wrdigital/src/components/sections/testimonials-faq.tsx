import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { TestimonialsTrack } from "@/components/testimonials-track";
import { faq, testimonials } from "@/lib/content";

export function TestimonialsFaq() {
  return (
    <>
      <section className="bg-panel text-panel-text">
        <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-12 max-w-md">
            Quem trabalhou com a gente
          </h2>
        </Reveal>

        <div className="pl-5 sm:pl-8 pb-16 sm:pb-24 -mt-16 sm:-mt-24">
          <TestimonialsTrack>
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="snap-start shrink-0 w-[85vw] sm:w-[420px] rounded-2xl border border-panel-line p-7 flex flex-col"
              >
                <blockquote className="text-panel-text/80 flex-1">“{t.quote}”</blockquote>
                <figcaption className="mt-6">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-panel-text/50">{t.role}</p>
                </figcaption>
              </figure>
            ))}
            <div className="shrink-0 w-px sm:w-5" aria-hidden="true" />
          </TestimonialsTrack>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-16 sm:py-24">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-12">
              Perguntas frequentes
            </h2>
          </Reveal>

          <Reveal stagger className="divide-y divide-line border-t border-b border-line">
            {faq.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-medium">
                  {item.question}
                  <Plus
                    size={18}
                    className="shrink-0 transition-transform group-open:rotate-45 text-ink-soft"
                  />
                </summary>
                <p className="text-sm text-ink-soft mt-3">{item.answer}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
