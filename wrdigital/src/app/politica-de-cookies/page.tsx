import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Quais cookies o site da WR Digital utiliza e como você pode controlá-los.",
};

export default function PoliticaDeCookiesPage() {
  return (
    <LegalLayout title="Política de Cookies" updatedAt="Setembro de 2026">
      <p>
        Cookies são pequenos arquivos armazenados no seu navegador que ajudam
        um site a funcionar e a entender como é utilizado. Veja como usamos
        cookies em {site.url}.
      </p>

      <section>
        <h2>1. Cookies essenciais</h2>
        <p>
          Usados para lembrar sua decisão sobre o banner de cookies e para o
          funcionamento básico do site. Não podem ser desativados, pois o
          site depende deles para operar corretamente.
        </p>
      </section>

      <section>
        <h2>2. Cookies de analytics</h2>
        <p>
          Usados apenas se você aceitar no banner de cookies, para entender
          quantas pessoas visitam o site, quais páginas são mais acessadas e
          de onde vêm os acessos. Essas informações são agregadas e não
          identificam você pessoalmente.
        </p>
      </section>

      <section>
        <h2>3. Como controlar os cookies</h2>
        <p>
          Você pode alterar sua decisão a qualquer momento apagando os dados
          de navegação do seu navegador, o que faz o banner de cookies
          aparecer novamente. A maioria dos navegadores também permite
          bloquear cookies de terceiros nas configurações de privacidade.
        </p>
      </section>

      <section>
        <h2>4. Mais informações</h2>
        <p>
          Para entender como tratamos os dados coletados através de cookies,
          consulte nossa{" "}
          <a href="/politica-de-privacidade" className="text-ink underline underline-offset-2">
            Política de Privacidade
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
