export interface Service {
  slug: string;
  title: string;
  summary: string;
  audience: string[];
  includes: string[];
  steps: string[];
  faq: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'importacao',
    title: 'Gestão de Importação Direta e Indireta',
    summary: 'Do planejamento à entrega, com a operação acompanhada e a modalidade escolhida de acordo com o seu negócio.',
    audience: [
      'Empresas que vão fazer a primeira importação',
      'Empresas que importam e querem ter mais controle sobre custos e prazos',
      'Empresas que avaliam importar por conta própria ou por meio de um intermediário',
    ],
    includes: [
      'Modelagem do negócio e comparação entre as modalidades de importação',
      'Levantamento dos tributos, despesas e licenças que afetam o produto',
      'Conferência dos documentos antes do embarque',
      'Acompanhamento do transporte, do desembaraço e da entrega',
    ],
    steps: [
      'Entendemos o produto, o fornecedor e o objetivo da compra',
      'Definimos a modalidade e estimamos os custos da operação',
      'Organizamos habilitações, licenças e documentos',
      'Acompanhamos o embarque e o desembaraço até a entrega',
    ],
    faq: [
      { q: 'Qual a diferença entre importação direta e indireta?', a: 'Na direta, a sua empresa é a importadora. Na indireta, outra empresa participa da operação, por conta e ordem ou por encomenda. A escolha muda responsabilidades, tributos e fluxo de caixa.' },
      { q: 'Preciso de habilitação para importar?', a: 'Em regra, a empresa precisa estar habilitada para operar no Siscomex. Avaliamos o seu caso e orientamos o pedido.' },
      { q: 'Todo produto pode ser importado?', a: 'Não. Alguns itens dependem de licença ou autorização de órgãos específicos e outros têm restrições. Verificamos isso antes da compra.' },
      { q: 'Em que momento devo procurar a consultoria?', a: 'De preferência antes de fechar o pedido com o fornecedor, quando ainda dá para ajustar condições, documentos e custos.' },
    ],
  },
  {
    slug: 'exportacao',
    title: 'Gestão de Exportação',
    summary: 'Estrutura para vender ao exterior com documentos corretos, logística planejada e menos retrabalho.',
    audience: [
      'Empresas que receberam um pedido do exterior e não sabem como atender',
      'Empresas que querem abrir a exportação como nova frente de venda',
      'Exportadores que precisam organizar a rotina e os documentos',
    ],
    includes: [
      'Análise da operação e das condições de venda',
      'Orientação sobre Incoterms e responsabilidades de cada parte',
      'Preparação e conferência dos documentos de exportação',
      'Coordenação do embarque e acompanhamento até o destino combinado',
    ],
    steps: [
      'Entendemos o produto, o mercado e o comprador',
      'Definimos condições de venda e responsabilidades',
      'Preparamos documentos e registros',
      'Coordenamos o embarque e acompanhamos a operação',
    ],
    faq: [
      { q: 'O que são Incoterms?', a: 'São termos internacionais que definem até onde vão as obrigações, os custos e os riscos do vendedor e do comprador.' },
      { q: 'Posso exportar em pequena quantidade?', a: 'Em muitos casos, sim. A viabilidade depende do produto, do destino e do custo logístico, que analisamos antes.' },
      { q: 'O país de destino faz exigências próprias?', a: 'Sim. Certificados, rotulagem e registros variam conforme o país e o produto, e precisam ser levantados antes do embarque.' },
      { q: 'A Almeco procura compradores no exterior?', a: 'O foco deste serviço é a gestão da operação. Converse com a equipe sobre a sua necessidade comercial.' },
    ],
  },
  {
    slug: 'conformidade-regulatoria',
    title: 'Conformidade Institucional e Regulatória',
    summary: 'Habilitações, licenças e procedimentos revisados para reduzir o risco de exigências, atrasos e penalidades.',
    audience: [
      'Empresas que precisam obter ou revisar a habilitação para operar',
      'Operações com produtos sujeitos a licença ou anuência de órgãos',
      'Empresas que receberam exigências ou autuações e querem corrigir a rotina',
    ],
    includes: [
      'Revisão de habilitações e cadastros',
      'Verificação de classificação fiscal e tratamento administrativo',
      'Mapeamento de licenças e órgãos anuentes',
      'Recomendações de procedimentos e controles internos',
    ],
    steps: [
      'Reunimos informações sobre a empresa e as operações',
      'Identificamos lacunas e riscos',
      'Priorizamos as correções',
      'Acompanhamos a regularização',
    ],
    faq: [
      { q: 'Por que a classificação fiscal importa?', a: 'O código NCM define tributos e exigências administrativas. Uma classificação errada pode gerar custo, retenção da carga e multa.' },
      { q: 'O que é órgão anuente?', a: 'É o órgão que precisa autorizar a importação ou exportação de determinados produtos, conforme a natureza da mercadoria.' },
      { q: 'A revisão serve para quem já opera há anos?', a: 'Sim. Normas mudam, e procedimentos antigos podem ter ficado desatualizados.' },
      { q: 'Vocês substituem o jurídico da empresa?', a: 'Não. A consultoria trata da rotina de comércio exterior e trabalha em conjunto com o jurídico quando o caso exige.' },
    ],
  },
  {
    slug: 'logistica-aduaneira',
    title: 'Logística e Operações Aduaneiras',
    summary: 'Transporte e desembaraço coordenados, para a carga seguir com informação clara em cada etapa.',
    audience: [
      'Empresas que lidam com atrasos ou custos inesperados de armazenagem',
      'Operações que envolvem vários prestadores sem uma coordenação única',
      'Empresas que precisam definir modal, rota e responsáveis',
    ],
    includes: [
      'Planejamento do transporte marítimo, aéreo ou rodoviário',
      'Coordenação entre agentes de carga, despachantes e transportadoras',
      'Acompanhamento do desembaraço aduaneiro',
      'Análise das causas de atrasos e custos extras',
    ],
    steps: [
      'Levantamos carga, origem, destino e prazo desejado',
      'Planejamos modal e prestadores',
      'Acompanhamos embarque, chegada e desembaraço',
      'Revisamos o que pode melhorar na próxima operação',
    ],
    faq: [
      { q: 'O que é desembaraço aduaneiro?', a: 'É o procedimento em que a Receita Federal conclui a conferência e libera a mercadoria importada ou autoriza a saída da exportada.' },
      { q: 'O que são os canais de conferência?', a: 'São os níveis de verificação aplicados na aduana, que vão da liberação automática à análise de documentos e da própria carga.' },
      { q: 'Como evitar custos de armazenagem e sobre-estadia?', a: 'Com documentos conferidos antes da chegada e prestadores alinhados. Não há como eliminar todo risco, mas dá para reduzi-lo.' },
      { q: 'Posso manter meus prestadores atuais?', a: 'Sim. A gestão pode coordenar quem já atende a sua empresa.' },
    ],
  },
];
