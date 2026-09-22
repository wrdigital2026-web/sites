import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { whatsappHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mensagem enviada",
  description: "Recebemos sua mensagem e vamos te responder em breve.",
  robots: { index: false, follow: true },
};

export default function ObrigadoPage() {
  return (
    <div className="mx-auto max-w-xl px-5 sm:px-8 py-28 sm:py-36 text-center">
      <CheckCircle2 size={48} className="mx-auto mb-6 text-brand-lime" strokeWidth={1.5} />
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
        Mensagem enviada.
      </h1>
      <p className="text-ink-soft mb-8">
        Recebemos seu contato e alguém do nosso time vai te responder em até
        um dia útil. Se preferir uma resposta mais rápida, chame a gente no
        WhatsApp.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-ink text-paper px-6 py-3 font-medium hover:opacity-85 transition-opacity"
        >
          Falar no WhatsApp
        </a>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 font-medium text-ink hover:bg-paper-raised transition-colors"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}
