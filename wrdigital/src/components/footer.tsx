import Link from "next/link";
import { Logo } from "./logo";
import { mainNav, services, site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-panel text-panel-text">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div className="col-span-2 md:col-span-1">
          <Logo variant="light" className="mb-4" />
          <p className="text-sm text-panel-text/60 max-w-xs">{site.tagline}</p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-panel-text/40 mb-4">Empresa</p>
          <ul className="space-y-2.5 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-panel-text/70 hover:text-panel-text transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-panel-text/40 mb-4">Serviços</p>
          <ul className="space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/servicos/${s.slug}`}
                  className="text-panel-text/70 hover:text-panel-text transition-colors"
                >
                  {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-panel-text/40 mb-4">Contato</p>
          <ul className="space-y-2.5 text-sm text-panel-text/70">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-panel-text transition-colors">
                {site.email}
              </a>
            </li>
            {site.phones.map((phone) => (
              <li key={phone}>{phone}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-panel-line">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-panel-text/50">
          <p>© {new Date().getFullYear()} {site.name}. Todos os direitos reservados.</p>
          <div className="flex gap-5">
            <Link href="/termos-de-uso" className="hover:text-panel-text transition-colors">
              Termos de uso
            </Link>
            <Link href="/politica-de-privacidade" className="hover:text-panel-text transition-colors">
              Política de privacidade
            </Link>
            <Link href="/politica-de-cookies" className="hover:text-panel-text transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
