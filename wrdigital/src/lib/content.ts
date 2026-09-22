export const site = {
  name: "WR Digital",
  legalName: "WR Digital Marketing e Tecnologia",
  url: "https://www.wrdigital.com.br",
  tagline: "Sites que carregam rápido, vendem mais e não parecem modelo pronto.",
  description:
    "Agência digital que projeta, constrói e mantém sites institucionais, lojas virtuais e landing pages para pequenas e médias empresas — com tráfego pago e social media para trazer gente de verdade até eles.",
  email: "faleconosco@wrdigital.com.br",
  phones: ["(11) 98243-3771", "(11) 99148-0203", "(19) 99003-8065"],
  whatsapp: {
    number: "5511982433771",
    message: "Olá! Vim pelo site da WR Digital e quero saber mais sobre um projeto.",
  },
} as const;

export const whatsappHref = (message?: string) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(
    message ?? site.whatsapp.message
  )}`;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Serviços", href: "/servicos" },
  { label: "Portfólio", href: "/portfolio" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  description: string;
  bullets: string[];
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "site-institucional",
    name: "Site Institucional",
    shortName: "Institucional",
    summary: "Um endereço fixo na internet que passa credibilidade antes da primeira mensagem.",
    description:
      "Construímos o site que representa sua empresa quando você não está na sala: rápido, organizado por prioridade de conteúdo e fácil de atualizar. Nada de texto genérico — cada seção existe para responder a uma dúvida real de quem está decidindo se confia em você.",
    bullets: [
      "Estrutura pensada a partir do que seu cliente precisa saber antes de ligar",
      "Painel de administração simples para você trocar textos e fotos sozinho",
      "Otimizado para aparecer no Google (SEO técnico incluso)",
      "Hospedagem, domínio e certificado de segurança configurados",
    ],
    metaDescription:
      "Sites institucionais rápidos, responsivos e otimizados para SEO. A WR Digital projeta e constrói o site que sua empresa precisa para ser encontrada e gerar confiança.",
  },
  {
    slug: "loja-virtual",
    name: "Loja Virtual",
    shortName: "Loja Virtual",
    summary: "Uma loja que funciona nas 3 da manhã de um domingo, sem travar no carrinho.",
    description:
      "Montamos sua loja virtual com catálogo organizado, checkout direto e integração com meios de pagamento e frete. O objetivo é simples: tirar atrito entre o cliente decidir comprar e o pagamento cair na sua conta.",
    bullets: [
      "Catálogo de produtos com busca, filtros e variações (cor, tamanho, etc.)",
      "Checkout otimizado para reduzir abandono de carrinho",
      "Integração com Pix, cartão e cálculo de frete automático",
      "Painel de pedidos e estoque para o dia a dia da operação",
    ],
    metaDescription:
      "Lojas virtuais completas com checkout otimizado, integração de pagamento e frete. A WR Digital cria e-commerces prontos para vender todos os dias.",
  },
  {
    slug: "landing-page",
    name: "Landing Page",
    shortName: "Landing Page",
    summary: "Uma página com um único objetivo: converter quem clicou no seu anúncio.",
    description:
      "Cada landing page que entregamos tem uma promessa clara, um formulário curto e zero distrações. Construída para rodar junto com campanhas de tráfego pago e medir exatamente quantas pessoas viraram lead.",
    bullets: [
      "Copy focada em uma única oferta ou ação",
      "Carregamento rápido para não perder cliques pagos",
      "Formulário integrado com WhatsApp, e-mail ou CRM",
      "Testes A/B de título e chamada para melhorar a conversão",
    ],
    metaDescription:
      "Landing pages rápidas e focadas em conversão, feitas para rodar com tráfego pago. A WR Digital projeta páginas que transformam clique em lead.",
  },
  {
    slug: "trafego-pago",
    name: "Tráfego Pago",
    shortName: "Tráfego Pago",
    summary: "Anúncios que colocam sua página na frente de quem já está procurando por você.",
    description:
      "Planejamos e operamos campanhas no Google e Meta Ads com foco em resultado, não em alcance vaidoso. Acompanhamos o custo por lead toda semana e ajustamos o que não está performando.",
    bullets: [
      "Campanhas no Google Ads e Meta Ads (Instagram e Facebook)",
      "Definição de público, orçamento e metas antes de veicular",
      "Relatório mensal em português claro, sem jargão de dashboard",
      "Otimização contínua de custo por lead e por venda",
    ],
    metaDescription:
      "Gestão de tráfego pago no Google Ads e Meta Ads com foco em custo por lead. A WR Digital planeja, veicula e otimiza campanhas todo mês.",
  },
  {
    slug: "social-media",
    name: "Social Media",
    shortName: "Social Media",
    summary: "Uma presença nas redes que parece cuidada — porque alguém está de fato cuidando.",
    description:
      "Cuidamos do calendário, das artes e da publicação das redes sociais do seu negócio, com uma linha visual que conversa com o resto da sua marca. Sem postar por postar: cada conteúdo tem um motivo.",
    bullets: [
      "Calendário editorial mensal alinhado com seu momento de negócio",
      "Artes e vídeos curtos com identidade visual consistente",
      "Publicação e resposta a comentários e mensagens diretas",
      "Relatório de alcance e engajamento todo mês",
    ],
    metaDescription:
      "Gestão de redes sociais com calendário editorial, artes e publicação mensal. A WR Digital cuida da presença da sua marca no Instagram e Facebook.",
  },
];

export type PortfolioItem = {
  name: string;
  category: string;
  description: string;
  href?: string;
};

export const portfolio: PortfolioItem[] = [
  {
    name: "RL Corretora",
    category: "Seguros",
    description: "Site institucional para corretora de seguros, com foco em geração de cotações.",
    href: "https://rlcorretora.com.br",
  },
  {
    name: "Actus Tecnologia",
    category: "Tecnologia",
    description: "Site institucional para empresa de soluções tecnológicas no mercado desde 2009.",
    href: "https://actustecnologia.com.br",
  },
  {
    name: "GoTo Actus Tecnologia",
    category: "Telefonia em nuvem",
    description: "Landing page de produto para solução de telefonia em nuvem (PABX virtual).",
    href: "https://goto.actustecnologia.com.br",
  },
  {
    name: "Theara",
    category: "Planejamento & Design",
    description: "Site institucional para estúdio de planejamento e design de interiores.",
    href: "https://theara.com.br",
  },
  {
    name: "NCS Planos de Saúde",
    category: "Saúde",
    description: "Site institucional para corretora especializada em planos de saúde empresariais e familiares.",
  },
  {
    name: "Creche Mãezinha",
    category: "Terceiro setor",
    description: "Site institucional para instituição sem fins lucrativos, com página de doações.",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Thompson",
    role: "Diretora de Marketing, GreenLeaf Solutions",
    quote:
      "A WR Digital transformou nosso site desatropelhado em uma plataforma moderna. O resultado apareceu nas métricas em poucas semanas.",
  },
  {
    name: "Michael Anderson",
    role: "CEO, TechSavvy Innovations",
    quote:
      "Entregaram exatamente o que buscávamos — no prazo, com comunicação clara em cada etapa do projeto.",
  },
  {
    name: "Olivia Martinez",
    role: "Diretora de Comunicação, EcoFuture Nonprofit",
    quote:
      "Depois do novo site, observamos um aumento de 40% no engajamento com nosso conteúdo institucional.",
  },
];

export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: "Qual o investimento médio para um site profissional?",
    answer:
      "Depende do escopo: um site institucional simples custa menos que uma loja virtual completa. Na conversa inicial entendemos seu objetivo e enviamos uma proposta fechada, sem surpresa depois.",
  },
  {
    question: "Vocês fazem o logotipo e a identidade visual também?",
    answer:
      "Sim. Se sua marca ainda não tem identidade visual definida, criamos logotipo, paleta de cores e tipografia antes de aplicar tudo no site.",
  },
  {
    question: "O site é personalizado ou um modelo pronto?",
    answer:
      "Cada site é desenhado para o seu negócio a partir do zero. Usamos componentes reutilizáveis para agilizar a construção, mas o layout, os textos e a estrutura são específicos para você.",
  },
  {
    question: "Como o site fica protegido contra invasões?",
    answer:
      "Hospedagem com certificado SSL, atualizações de segurança e backups automáticos fazem parte de todo projeto entregue.",
  },
  {
    question: "Existe manutenção mensal? O que ela inclui?",
    answer:
      "Sim, é opcional. O plano de manutenção cobre atualizações, backups, monitoramento e pequenos ajustes de conteúdo sem custo adicional por chamado.",
  },
  {
    question: "Vocês cuidam de redes sociais e anúncios pagos também?",
    answer:
      "Sim. Além do site, oferecemos gestão de redes sociais e campanhas de tráfego pago no Google e Meta Ads para trazer visitantes até ele.",
  },
];

export const stats = [
  { value: "10+", label: "anos de experiência em web e marketing" },
  { value: "97%", label: "pontuação média de performance de página" },
  { value: "+60%", label: "aumento médio de tráfego reportado por clientes" },
  { value: "+30%", label: "aumento médio de receita reportado por clientes" },
];
