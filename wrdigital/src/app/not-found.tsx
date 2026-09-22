import Link from "next/link";
import { whatsappHref } from "@/lib/content";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 sm:px-8 py-28 sm:py-36 text-center">
      <p className="font-mono text-sm text-ink-soft mb-6">$ wr build --rota=/essa-pagina</p>
      <div className="rounded-2xl bg-panel text-panel-text p-6 sm:p-8 mb-8 text-left font-mono text-sm space-y-2">
        <p className="text-panel-text/60">✓ servidor respondeu</p>
        <p className="text-[#ff8a80]">✗ página não encontrada (404)</p>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">
        Essa página não existe.
      </h1>
      <p className="text-ink-soft mb-8">
        O link pode estar desatualizado ou o endereço foi digitado errado.
        Volte para o início ou fale com a gente direto no WhatsApp.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-ink text-paper px-6 py-3 font-medium hover:opacity-85 transition-opacity"
        >
          Voltar ao início
        </Link>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 font-medium text-ink hover:bg-paper-raised transition-colors"
        >
          Falar no WhatsApp
        </a>
      </div>
    </div>
  );
}
