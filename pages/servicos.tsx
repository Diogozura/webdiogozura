import Head from 'next/head';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import { ContactCta } from '@/src/components/ContactCta/ContactCta';
import { ContactFlow } from '@/src/components/ContactFlow/ContactFlow';
import { serviceItems } from '@/src/data/services';
import { solucoes } from '@/src/data/solucoes';
import { MONIT360_IXC_OPA_URL, SITE_URL } from '@/src/lib/constants';
import { BUSINESS_ID } from '@/src/lib/structuredData';
import styles from '@/styles/Servicos.module.css';

const PAGE_URL = `${SITE_URL}/servicos`;
const TITLE = 'Atendimento com IA, automação, integrações e sites | Diogo Zura';
const DESCRIPTION =
  'Atendimento com IA no WhatsApp, automação de processos, sistemas sob medida, integração entre ERP, CRM e planilhas, e sites para empresas.';

const SERVICES_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: serviceItems.map((service, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Service',
      name: service.title,
      description: `${service.short} ${service.features.join('. ')}.`,
      provider: { '@id': BUSINESS_ID },
      areaServed: { '@type': 'Country', name: 'Brasil' },
      url: `${PAGE_URL}#${service.id}`,
    },
  })),
};

export default function Servicos() {
  return (
    <>
      <NextSeo
        title={TITLE}
        description={DESCRIPTION}
        canonical={PAGE_URL}
        openGraph={{ url: PAGE_URL, title: TITLE, description: DESCRIPTION }}
      />
      <Head>
        <script key="servicos" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_JSON_LD) }} />
      </Head>

      <section className={`container ${styles.topo}`}>
        <h1 className="tituloPagina">O que eu faço na sua empresa</h1>
        <p className="lead">Dá para começar por uma parte só. O resto entra quando fizer sentido.</p>
      </section>

      <section className={`container ${styles.lista}`}>
        {serviceItems.map((service) => (
          <div key={service.id} id={service.id} className={styles.servico}>
            <div>
              <h2>{service.title}</h2>
              <p className={styles.resumo}>{service.short}</p>
            </div>
            <ul>
              {service.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
        <div id="provedores" className={styles.servico}>
          <div>
            <h2>Provedores de internet</h2>
            <p className={styles.resumo}>Atendimento com IA integrado ao IXC Provedor e ao OPA Suite.</p>
          </div>
          <ul>
            <li>Aviso de massiva e de manutenção programada</li>
            <li>Segunda via automática</li>
            <li>
              <a href={MONIT360_IXC_OPA_URL} className="link">
                Ver no Monit360
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="container section">
        <h2 className="tituloSecao">Por situação</h2>
        <ul className={styles.situacoes}>
          {solucoes.map((s) => (
            <li key={s.slug}>
              <h3>
                <Link href={`/solucoes/${s.slug}`} className="link">
                  {s.nome}
                </Link>
              </h3>
              <p>{s.lead}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="briefing-site" className={styles.nevoa}>
        <div className={`container ${styles.briefing}`}>
          <div>
            <h2 className="tituloSecao">Quer um site? Monte o pedido em 2 minutos</h2>
            <p className="lead">Responda algumas perguntas e a proposta já sai com as informações certas.</p>
          </div>
          <ContactFlow />
        </div>
      </section>

      <ContactCta title="Não sabe por onde começar? Me conte como funciona hoje" />
    </>
  );
}
