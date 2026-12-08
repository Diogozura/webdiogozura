import { serviceItems } from '@/src/data/services';
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  MONIT360_URL,
  PHONE_DISPLAY,
  SITE_URL,
  WHATSAPP_URL,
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
      jobTitle: 'Fundador e especialista em IA e automação para empresas',
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      },
      email: CONTACT_EMAIL,
      address: ADDRESS,
      worksFor: { '@id': MONIT360_ID },
      knowsAbout: [
        'Inteligência artificial para empresas',
        'Agentes de IA no WhatsApp',
        'Automação de processos',
        'Integração de sistemas via API',
        'Desenvolvimento de sistemas',
        'Desenvolvimento de sites',
        'SEO',
        'GEO (Generative Engine Optimization)',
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
      name: 'Diogo Zura — Tecnologia, IA e Automação para Empresas',
      alternateName: 'Diogo Zura',
      description:
        'Tecnologia para empresas ganharem tempo e economizarem: atendimento com IA no WhatsApp, automação de processos, sistemas sob medida, integrações entre sistemas e sites com SEO e GEO. Atende empresas de todos os setores, como saúde, comércio, serviços, indústria e provedores de internet.',
      slogan: 'Sua empresa trabalhando menos e economizando mais',
      url: SITE_URL,
      email: CONTACT_EMAIL,
      contactPoint: {
        '@type': 'ContactPoint',
        name: 'WhatsApp',
        description: `Atendimento somente por mensagem no WhatsApp: ${PHONE_DISPLAY}`,
        email: CONTACT_EMAIL,
        contactType: 'sales',
        areaServed: 'BR',
        availableLanguage: 'Portuguese',
        url: WHATSAPP_URL,
      },
      taxID: '63.778.205/0001-12',
      image: `${SITE_URL}/hero-link-preview-diogo-zura-v2.png`,
      address: ADDRESS,
      geo: { '@type': 'GeoCoordinates', latitude: -23.6034, longitude: -46.9187 },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      knowsAbout: ['Inteligência artificial', 'Automação de processos', 'Atendimento com IA no WhatsApp', 'Integração de sistemas', 'Sistemas sob medida', 'Sites', 'SEO', 'GEO'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Soluções de tecnologia para empresas',
        itemListElement: serviceItems.map((service) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: service.title, description: service.short, url: `${SITE_URL}/servicos#${service.id}` },
        })),
      },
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
