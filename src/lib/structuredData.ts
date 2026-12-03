import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  MONIT360_URL,
  SITE_URL,
} from '@/src/lib/constants';

export const PERSON_ID = `${SITE_URL}/#diogo-zura`;
export const BUSINESS_ID = `${SITE_URL}/#negocio`;
export const MONIT360_ID = `${MONIT360_URL}/#organization`;

const ADDRESS = {
  '@type': 'PostalAddress',
  addressLocality: 'Cotia',
  addressRegion: 'SP',
  addressCountry: 'BR',
};

// Grafo único: liga a pessoa (Diogo Zura), o negócio (diogozura.com) e o produto
// para provedores (Monit360), para buscadores e IAs entenderem que são a mesma entidade.
export const SITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Diogo Zura',
      url: SITE_URL,
      image: `${SITE_URL}/hero-link-preview-diogo-zura-v2.png`,
      jobTitle: 'Desenvolvedor de sites e sistemas, especialista em automação para provedores de internet',
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      },
      email: CONTACT_EMAIL,
      address: ADDRESS,
      worksFor: { '@id': MONIT360_ID },
      knowsAbout: [
        'Desenvolvimento de sites',
        'Desenvolvimento de sistemas',
        'SEO',
        'GEO (Generative Engine Optimization)',
        'Automação de processos',
        'Automação de atendimento',
        'Provedores de internet (ISP)',
        'IXC Provedor',
        'OPA Suite',
        'Chatbot com IA para WhatsApp',
        'Aviso de massiva',
      ],
      sameAs: [LINKEDIN_URL, INSTAGRAM_URL],
    },
    {
      '@type': 'Organization',
      '@id': MONIT360_ID,
      name: 'Monit360',
      url: MONIT360_URL,
      founder: { '@id': PERSON_ID },
      description:
        'Complemento para provedores de internet: aviso de massiva e atendimento no WhatsApp com agentes de IA, integrado ao IXC Provedor, Hubsoft, OPA Suite e UpChat.',
    },
    {
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: 'Diogo Zura — Sites, Sistemas e Automação para Empresas',
      description:
        'Sites para empresas, posicionamento na internet (SEO e GEO), sistemas sob medida, automação de processos e automação de atendimento com IA para provedores de internet (IXC Provedor + OPA Suite).',
      priceRange: 'A partir de R$ 200',
      url: SITE_URL,
      email: CONTACT_EMAIL,
      telephone: '+55 11 92700-1508',
      taxID: '63.778.205/0001-12',
      image: `${SITE_URL}/hero-link-preview-diogo-zura-v2.png`,
      address: ADDRESS,
      geo: { '@type': 'GeoCoordinates', latitude: -23.6034, longitude: -46.9187 },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      founder: { '@id': PERSON_ID },
      sameAs: [LINKEDIN_URL, INSTAGRAM_URL, MONIT360_URL],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Diogo Zura',
      inLanguage: 'pt-BR',
      publisher: { '@id': BUSINESS_ID },
    },
  ],
};
