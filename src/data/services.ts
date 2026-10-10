export type ServiceItem = {
  id: string;
  title: string;
  priceFrom?: string;
  description: string;
  features: string[];
  href?: string;
  hrefLabel?: string;
};

export const serviceItems: ServiceItem[] = [
  {
    id: 'sites',
    title: 'Sites para empresas',
    priceFrom: 'a partir de R$ 200',
    description: 'Sites institucionais, landing pages e páginas de vendas rápidos, responsivos e prontos para transformar visitas em clientes.',
    features: ['Design responsivo', 'Carregamento rápido', 'Botão de WhatsApp e formulários', 'Entrega rápida'],
    href: '/portfolio',
    hrefLabel: 'Ver sites que desenvolvi',
  },
  {
    id: 'posicionamento',
    title: 'Posicionamento na internet (SEO e GEO)',
    description: 'Sua empresa encontrada no Google, no Google Maps e nas respostas de IAs como ChatGPT, Gemini e Perplexity.',
    features: ['SEO técnico e de conteúdo', 'GEO: otimização para buscas com IA', 'Google Meu Negócio', 'Dados estruturados (schema.org)'],
  },
  {
    id: 'sistemas',
    title: 'Sistemas e automação de processos',
    description: 'Sistemas web, dashboards, integrações entre sistemas e automações que eliminam trabalho manual e repetitivo da sua equipe.',
    features: ['Levantamento de requisitos', 'Integrações via API', 'Automação de rotinas internas', 'Suporte pós-entrega'],
  },
  {
    id: 'telecom',
    title: 'Automação de atendimento para provedores de internet',
    description: 'Integração do IXC Provedor com o OPA Suite e agentes de IA: o atendimento repetitivo do provedor resolvido sem operador, 24h por dia.',
    features: [
      'Integração IXC Provedor + OPA Suite',
      'Atendimento 24h com IA no WhatsApp',
      'Aviso de massiva e 2ª via automática',
      'Sem mensalidade',
    ],
    href: 'https://www.monit360.solutions/ixc-opa-suite',
    hrefLabel: 'Ver implantação IXC + OPA Suite',
  },
];
