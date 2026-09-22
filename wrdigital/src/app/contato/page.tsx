import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Fale com a WR Digital sobre seu projeto de site, loja virtual, landing page, tráfego pago ou social media.",
};

export default function ContatoPage() {
  return (
    <div className="pt-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-8 sm:pt-12">
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight max-w-xl">
          Contato
        </h1>
      </div>
      <ContactSection />
    </div>
  );
}
