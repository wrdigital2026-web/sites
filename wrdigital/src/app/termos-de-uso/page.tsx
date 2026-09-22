import type { Metadata } from "next";
import { LegalLayout } from "@/components/legal-layout";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Condições de uso do site da WR Digital.",
};

export default function TermosDeUsoPage() {
  return (
    <LegalLayout title="Termos de Uso" updatedAt="Setembro de 2026">
      <p>
        Ao acessar {site.url}, você concorda com os termos descritos abaixo.
        Se não concordar, pedimos que não utilize o site.
      </p>

      <section>
        <h2>1. Sobre o site</h2>
        <p>
          Este site tem finalidade institucional e comercial: apresentar os
          serviços da {site.legalName} e permitir que visitantes entrem em
          contato para solicitar orçamentos.
        </p>
      </section>

      <section>
        <h2>2. Uso permitido</h2>
        <p>
          O conteúdo deste site pode ser acessado para fins pessoais e não
          comerciais. É proibido copiar, reproduzir ou distribuir textos,
          imagens ou identidade visual sem autorização prévia por escrito.
        </p>
      </section>

      <section>
        <h2>3. Propriedade intelectual</h2>
        <p>
          Marca, logotipo, textos e imagens deste site pertencem à{" "}
          {site.legalName} ou são utilizados sob licença, sendo protegidos
          pela legislação de direitos autorais e propriedade industrial.
        </p>
      </section>

      <section>
        <h2>4. Orçamentos e propostas</h2>
        <p>
          Informações de preço e prazo enviadas por e-mail, WhatsApp ou
          formulário são propostas comerciais e não têm caráter vinculante até
          a formalização de um contrato entre as partes.
        </p>
      </section>

      <section>
        <h2>5. Limitação de responsabilidade</h2>
        <p>
          Fazemos o possível para manter o site disponível e com informações
          atualizadas, mas não garantimos disponibilidade ininterrupta nem nos
          responsabilizamos por decisões tomadas exclusivamente com base no
          conteúdo deste site.
        </p>
      </section>

      <section>
        <h2>6. Alterações destes termos</h2>
        <p>
          Podemos atualizar estes termos a qualquer momento. A versão vigente
          é sempre a publicada nesta página.
        </p>
      </section>

      <section>
        <h2>7. Contato</h2>
        <p>
          Dúvidas sobre estes termos podem ser enviadas para{" "}
          <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-2">
            {site.email}
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
