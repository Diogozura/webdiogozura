export type PortfolioCategory = 'site' | 'complexo';

export type PortfolioItem = {
  id: string;
  title: string;
  description: string;
  category: PortfolioCategory;
  url: string;
  /** Imagem da página inicial, em public/portfolio/sites. */
  captura?: string;
  logo?: string;
  logoBg?: 'light' | 'dark';
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'graja-fibra',
    title: 'Grajaú Fibra',
    description: 'Provedor de internet. Melhorei os fluxos de atendimento ao cliente, criei automações internas e acompanho os resultados.',
    category: 'complexo',
    url: 'https://www.grajafibra.com.br/',
  },
  {
    id: 'vnt-fibra',
    title: 'VNT Fibra',
    description: 'Provedor de internet. Projetos de automação para otimizar processos e dar à gestão os números para decidir.',
    category: 'complexo',
    url: 'https://vntfibras.com.br/',
  },
  {
    id: 'vk-marmoraria',
    title: 'VK Mármores e Granitos',
    description: 'Site com catálogo de pedras, peças sob medida e projetos instalados.',
    category: 'site',
    url: 'https://www.vkmarmoraria.com.br/',
    captura: '/portfolio/sites/vk-marmoraria.webp',
  },
  {
    id: 'mariana-karas',
    title: 'Mariana Karas, psicóloga',
    description: 'Site para atendimento infantil e adolescente, presencial e online.',
    category: 'site',
    url: 'https://marianakaras.com.br/',
    captura: '/portfolio/sites/mariana-karas.webp',
  },
  {
    id: 'juliana-camargo-personal',
    title: 'Juliana Camargo Personal',
    description: 'Site e página de captação para personal trainer.',
    category: 'site',
    url: 'https://julianacamargopersonal.com.br/',
    captura: '/portfolio/sites/juliana-camargo.webp',
  },
  {
    id: 'rx-social',
    title: 'RX Social',
    description: 'Site para agência de redes sociais.',
    category: 'site',
    url: 'https://www.rxsocial.com.br/',
    captura: '/portfolio/sites/rx-social.webp',
  },
];
