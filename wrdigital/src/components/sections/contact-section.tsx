import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { site } from "@/lib/content";

export function ContactSection() {
  return (
    <section id="contato" className="border-t border-line">
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-5 max-w-sm">
            Vamos falar sobre o seu projeto
          </h2>
          <p className="text-ink-soft max-w-sm mb-8">
            Conta o que você precisa. Respondemos em até um dia útil.
          </p>

          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2.5 text-ink-soft">
              <Mail size={16} className="shrink-0" />
              <a href={`mailto:${site.email}`} className="hover:text-ink transition-colors">
                {site.email}
              </a>
            </li>
            {site.phones.map((phone) => (
              <li key={phone} className="flex items-center gap-2.5 text-ink-soft">
                <Phone size={16} className="shrink-0" />
                {phone}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-paper-raised p-6 sm:p-8">
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}
