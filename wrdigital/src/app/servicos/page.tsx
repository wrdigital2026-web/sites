import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Serviços",
  description:
    "Site institucional, loja virtual, landing page, tráfego pago e social media — conheça os serviços da WR Digital.",
};

export default function ServicosPage() {
  return (
    <div>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20 pb-12">
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight max-w-xl">
          O que a gente entrega
        </h1>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-16 sm:pb-24">
        <Reveal
          stagger
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line rounded-2xl overflow-hidden"
        >
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/servicos/${service.slug}`}
              className="group bg-paper-raised p-7 sm:p-8 hover:bg-paper transition-colors flex flex-col"
            >
              <h2 className="font-display text-xl font-semibold mb-3">{service.name}</h2>
              <p className="text-sm text-ink-soft mb-6 flex-1">{service.summary}</p>
              <span className="inline-flex items-center gap-2 text-sm font-medium text-ink">
                Saiba mais
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </div>
  );
}
