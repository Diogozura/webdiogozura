import Head from 'next/head';
import { NextSeo } from 'next-seo';
import { serviceItems } from '@/src/data/services';
import Link from 'next/link';
import { SparklesIcon, CheckIcon, ArrowRightIcon } from '@/src/components/Icons/Icons';
import { SERVICE_ICONS } from '@/src/components/Icons/serviceIcons';
import { SITE_URL, WHATSAPP_URL } from '@/src/lib/constants';
import { BUSINESS_ID } from '@/src/lib/structuredData';
import { ContactFlow } from '@/src/components/ContactFlow/ContactFlow';
import { Reveal } from '@/src/components/Reveal/Reveal';
import styles from '@/styles/Servicos.module.css';

const SERVICES_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: serviceItems.map((service, i) => ({
    '@type': 'Service',
    position: i + 1,
    name: service.title,
    description: service.description,
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    url: service.href?.startsWith('http') ? service.href : `${SITE_URL}${service.href ?? '/servicos'}`,
  })),
};

export default function Servicos() {
  return (
    <>
      <NextSeo
        title="Serviços: Sites, SEO, Sistemas e Automação para Empresas — Diogo Zura"
        description="Sites para empresas, posicionamento na internet (SEO e GEO), sistemas sob medida, automação de processos e automação de atendimento com IA para provedores de internet. Base em Cotia, SP, atendimento remoto para todo o Brasil."
        canonical="https://www.diogozura.com/servicos"
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_JSON_LD) }}
        />
      </Head>

      <section className={`container ${styles.hero}`}>
        <h1 className={styles.title}>Sites, sistemas e automação para empresas</h1>
        <p className={styles.lead}>
          Do site que coloca sua empresa no Google ao sistema que automatiza a operação — com especialidade em
          automação de atendimento para provedores de internet.
        </p>
      </section>

      <section className="container section" style={{ paddingTop: 24 }}>
        <div className={styles.grid}>
          {serviceItems.map((service, i) => {
            const Icon = SERVICE_ICONS[service.id] ?? SparklesIcon;
            return (
              <Reveal key={service.id} className={styles.card} delay={i * 80}>
                <div className={styles.cardIcon}>
                  <Icon />
                </div>
                {service.priceFrom && <span className={styles.price}>{service.priceFrom}</span>}
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className={styles.features}>
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <CheckIcon size={14} className={styles.featureIcon} />
                      {feature}
                    </li>
                  ))}
                </ul>
                {service.href && (
                  <Link href={service.href} className={styles.cardLink}>
                    {service.hrefLabel ?? 'Saiba mais'} <ArrowRightIcon size={14} />
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>

        <div className={styles.finalCta}>
          <h2>Não sabe exatamente o que precisa?</h2>
          <p>Me conta um pouco sobre o seu negócio e eu te ajudo a encontrar a melhor solução.</p>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn" style={{ background: '#fff', color: 'var(--primary)' }}>
            Conversar no WhatsApp
          </a>
        </div>
      </section>

      <section id="briefing-site" className="container section">
        <div className={styles.briefingHead}>
          <h2>Precisa de um site? Monte o briefing em 2 minutos</h2>
          <p>Responda algumas perguntas e eu já recebo as informações certas para montar a proposta.</p>
        </div>
        <ContactFlow />
      </section>
    </>
  );
}
