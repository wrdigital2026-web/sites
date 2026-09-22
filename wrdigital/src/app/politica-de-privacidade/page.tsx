import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como a WR Digital coleta, usa e protege os dados pessoais de quem visita o site e entra em contato com a agência.",
};

export default function PoliticaDePrivacidadePage() {
  return (
    <LegalLayout title="Política de Privacidade" updatedAt="Setembro de 2026">
      <p>
        Esta Política de Privacidade explica como a {site.legalName} (&quot;
        {site.name}&quot;, &quot;nós&quot;) coleta, usa, armazena e protege os
        dados pessoais de quem visita {site.url} ou entra em contato conosco,
        em conformidade com a Lei Geral de Proteção de Dados (Lei nº
        13.709/2018 — LGPD).
      </p>

      <section>
        <h2>1. Quais dados coletamos</h2>
        <ul>
          <li>
            Dados fornecidos por você no formulário de contato: nome, empresa,
            telefone, e-mail e mensagem.
          </li>
          <li>
            Dados de navegação coletados por cookies e ferramentas de
            analytics, como páginas visitadas, tempo de sessão e origem do
            acesso — apenas quando você autoriza no banner de cookies.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Para que usamos esses dados</h2>
        <ul>
          <li>Responder às suas solicitações de contato e orçamento.</li>
          <li>Entender como o site é utilizado, para melhorá-lo.</li>
          <li>Cumprir obrigações legais e regulatórias.</li>
        </ul>
      </section>

      <section>
        <h2>3. Com quem compartilhamos</h2>
        <p>
          Não vendemos seus dados. Compartilhamos informações apenas com
          prestadores de serviço que nos ajudam a operar o site (como
          hospedagem, envio de e-mail e ferramentas de analytics) e apenas na
          medida necessária para prestar esses serviços.
        </p>
      </section>

      <section>
        <h2>4. Seus direitos</h2>
        <p>
          Você pode solicitar a qualquer momento a confirmação, o acesso, a
          correção ou a exclusão dos seus dados pessoais, além de revogar o
          consentimento dado. Para exercer esses direitos, entre em contato
          pelo e-mail{" "}
          <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-2">
            {site.email}
          </a>
          .
        </p>
      </section>

      <section>
        <h2>5. Cookies</h2>
        <p>
          Usamos cookies para funcionamento básico do site e, mediante seu
          consentimento, para medir audiência. Veja detalhes na nossa{" "}
          <a href="/politica-de-cookies" className="text-ink underline underline-offset-2">
            Política de Cookies
          </a>
          .
        </p>
      </section>

      <section>
        <h2>6. Alterações desta política</h2>
        <p>
          Podemos atualizar esta política periodicamente. A data da última
          atualização está sempre indicada no topo desta página.
        </p>
      </section>
    </LegalLayout>
  );
}
