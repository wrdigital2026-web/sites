import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { services, whatsappHref } from "@/lib/content";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata(
  props: PageProps<"/servicos/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.name,
    description: service.metaDescription,
  };
}

export default async function ServicoPage(props: PageProps<"/servicos/[slug]">) {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== slug);

  return (
    <div>
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 sm:pt-20 pb-12">
        <p className="text-sm text-ink-soft mb-5">
          <Link href="/servicos" className="hover:text-ink transition-colors">
            Serviços
          </Link>{" "}
          / {service.shortName}
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight max-w-2xl mb-6">
          {service.name}
        </h1>
        <p className="text-lg text-ink-soft max-w-2xl">{service.description}</p>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8 pb-16 sm:pb-24 grid lg:grid-cols-[1fr_1fr] gap-12">
        <Reveal stagger as="ul" className="space-y-4">
          {service.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <Check size={18} className="shrink-0 mt-0.5 text-brand-lime" />
              <span className="text-ink-soft">{bullet}</span>
            </li>
          ))}
        </Reveal>

        <div className="rounded-2xl bg-panel text-panel-text p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="font-display text-xl font-semibold mb-2">
              Quer um orçamento para {service.shortName.toLowerCase()}?
            </p>
            <p className="text-sm text-panel-text/60 mb-6">
              Conte um pouco sobre seu negócio e a gente te responde com uma
              proposta objetiva.
            </p>
          </div>
          <a
            href={whatsappHref(`Olá! Quero saber mais sobre ${service.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full brand-gradient-bg text-ink px-6 py-3 font-medium hover:opacity-90 transition-opacity"
          >
            Fale conosco
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
          <p className="text-sm text-ink-soft mb-5">Outros serviços</p>
          <Reveal stagger className="flex flex-wrap gap-3">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/servicos/${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink hover:bg-paper-raised transition-colors"
              >
                {s.name}
                <ArrowRight size={14} />
              </Link>
            ))}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
