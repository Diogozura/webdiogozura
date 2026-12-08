import Head from 'next/head';
import { NextSeo } from 'next-seo';
import { serviceItems } from '@/src/data/services';
import { CheckIcon, ArrowRightIcon, SignalIcon, WhatsAppIcon } from '@/src/components/Icons/Icons';
import { ILLUSTRATIONS } from '@/src/components/Illustrations/Illustrations';
import { MONIT360_IXC_OPA_URL, PHONE_DISPLAY, SITE_URL, WHATSAPP_URL } from '@/src/lib/constants';
import { BUSINESS_ID } from '@/src/lib/structuredData';
import { ContactFlow } from '@/src/components/ContactFlow/ContactFlow';
import { Reveal } from '@/src/components/Reveal/Reveal';
import styles from '@/styles/Servicos.module.css';

const PAGE_URL = `${SITE_URL}/servicos`;

const SERVICES_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: serviceItems.map((service, i) => ({
    '@type': 'Service',
    position: i + 1,
    name: service.title,
    description: `${service.short} ${service.features.join('. ')}.`,
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    url: `${PAGE_URL}#${service.id}`,
  })),
};

export default function Servicos() {
  return (
    <>
      <NextSeo
        title="Soluções: IA, Automação, Sistemas e Sites para Empresas — Diogo Zura"
        description="Atendimento com IA no WhatsApp, automação de processos, sistemas sob medida, integrações e sites. Tecnologia para sua empresa ganhar tempo e economizar."
        canonical={PAGE_URL}
        openGraph={{ url: PAGE_URL }}
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICES_JSON_LD) }} />
      </Head>

      <section className={`container ${styles.hero}`}>
        <h1 className={styles.title}>
          Tecnologia que <span className="gradientText">trabalha por você</span>
        </h1>
        <p className={styles.lead}>Escolha por onde começar. A gente cuida do resto.</p>
        <nav className={styles.jump} aria-label="Soluções">
          {serviceItems.map((service) => (
            <a key={service.id} href={`#${service.id}`}>
              {service.title}
            </a>
          ))}
        </nav>
      </section>

      <section className="container">
        {serviceItems.map((service, i) => {
          const Art = ILLUSTRATIONS[service.id];
          return (
            <Reveal key={service.id} id={service.id} className={`${styles.row} ${i % 2 === 1 ? styles.reverse : ''}`}>
              <div className={styles.art}>{Art && <Art />}</div>
              <div className={styles.text}>
                <span className={styles.step}>0{i + 1}</span>
                <h2>{service.title}</h2>
                <p>{service.short}</p>
                <ul className={styles.features}>
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <CheckIcon size={16} className={styles.featureIcon} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={styles.rowLink}>
                  Quero isso na minha empresa <ArrowRightIcon size={14} />
                </a>
              </div>
            </Reveal>
          );
        })}

        <Reveal id="provedores" className={styles.isp}>
          <span className={styles.ispIcon}>
            <SignalIcon size={28} />
          </span>
          <div>
            <h2>Também atendemos provedores de internet</h2>
            <p>Atendimento com IA integrado ao IXC Provedor e ao OPA Suite, aviso de massiva e 2ª via automática.</p>
          </div>
          <a href={MONIT360_IXC_OPA_URL} className="btn btnGhost">
            Ver no Monit360 <ArrowRightIcon size={14} />
          </a>
        </Reveal>
      </section>

      <section className="container section">
        <div className={styles.finalCta}>
          <h2>Não sabe por onde começar?</h2>
          <p>Conta como funciona sua empresa hoje. A gente mostra o que dá para automatizar.</p>
          <div className={styles.ctaRow}>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={`btn ${styles.btnWhite}`}>
              <WhatsAppIcon size={20} /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <section id="briefing-site" className="container" style={{ paddingBottom: 96 }}>
        <div className={styles.briefingHead}>
          <h2>Quer um site? Monte o pedido em 2 minutos</h2>
          <p>Responda algumas perguntas e a proposta já sai com as informações certas.</p>
        </div>
        <ContactFlow />
      </section>
    </>
  );
}
