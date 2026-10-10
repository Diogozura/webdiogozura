import Head from 'next/head';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import { portfolioItems } from '@/src/data/portfolio';
import { serviceItems } from '@/src/data/services';
import { homeFaq } from '@/src/data/homeFaq';
import { PortfolioCard } from '@/src/components/PortfolioCard/PortfolioCard';
import { ClientLogos } from '@/src/components/ClientLogos/ClientLogos';
import { Reveal } from '@/src/components/Reveal/Reveal';
import { SERVICE_ICONS } from '@/src/components/Icons/serviceIcons';
import {
  ArrowRightIcon,
  ChartBarIcon,
  ChatIcon,
  InvoiceIcon,
  LinkedinIcon,
  MailIcon,
  SignalIcon,
  SparklesIcon,
} from '@/src/components/Icons/Icons';
import { CONTACT_EMAIL, LINKEDIN_URL, MONIT360_IXC_OPA_URL, WHATSAPP_URL } from '@/src/lib/constants';
import styles from '@/styles/Home.module.css';

const sites = portfolioItems.filter((item) => item.category === 'site');
const telecomCases = portfolioItems.filter((item) => item.category === 'complexo');

const ISP_HIGHLIGHTS = [
  {
    icon: ChatIcon,
    title: 'Atendimento 24h com IA',
    text: 'Agentes de IA no WhatsApp resolvem segunda via, status de conexão, desbloqueio e dados cadastrais sem operador.',
  },
  {
    icon: SignalIcon,
    title: 'Aviso de massiva',
    text: 'Quando a rede cai, só os clientes afetados são avisados — e a fila de “minha internet caiu” não explode.',
  },
  {
    icon: InvoiceIcon,
    title: '2ª via automática',
    text: 'Boleto e PIX enviados direto do IXC Provedor pelo próprio atendimento, sem ninguém da equipe precisar buscar.',
  },
  {
    icon: ChartBarIcon,
    title: 'Relatórios da operação',
    text: 'Visão clara do que a IA resolveu, do que foi para o humano e de onde estão os gargalos do atendimento.',
  },
];

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeFaq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function Home() {
  return (
    <>
      <NextSeo
        title="Diogo Zura — Sites, Sistemas e Automação para Empresas"
        description="Sites para empresas, posicionamento no Google e nas IAs (SEO e GEO), sistemas sob medida e automação de processos. Especialista em automação de atendimento com IA para provedores de internet (IXC + OPA Suite)."
        canonical="https://www.diogozura.com"
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }} />
      </Head>

      <section className={`container ${styles.hero}`}>
        <span className={styles.badge}>Tecnólogo em Análise e Desenvolvimento de Sistemas · Fundador do Monit360</span>
        <h1 className={styles.title}>
          Sites, sistemas e automação para sua empresa <span className="gradientText">crescer na internet</span>
        </h1>
        <p className={styles.subtitle}>
          Faço sites para empresas, posiciono seu negócio no Google e nas IAs, desenvolvo sistemas sob medida e
          automatizo processos — com especialidade em automação de atendimento para provedores de internet.
        </p>
        <p className={styles.location}>📍 Base em Cotia, São Paulo — atendimento remoto para empresas de todo o Brasil.</p>
        <div className={styles.ctaRow}>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btnPrimary">
            Conversar no WhatsApp
          </a>
          <Link href="/servicos" className="btn btnGhost">
            Ver serviços
          </Link>
        </div>

        <div className={styles.highlights}>
          {serviceItems.map((service, i) => {
            const Icon = SERVICE_ICONS[service.id] ?? SparklesIcon;
            return (
              <Reveal key={service.id} className={styles.highlightCard} delay={i * 80}>
                <div className={styles.highlightIcon}>
                  <Icon />
                </div>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                {service.href && (
                  <Link href={service.href} className={styles.cardLink}>
                    {service.hrefLabel ?? 'Saiba mais'} <ArrowRightIcon size={14} />
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

    

      <section className="container section">
        <Reveal className={styles.sectionHead}>
          <div>
            <h2>Sites que desenvolvi</h2>
            <p className={styles.sectionLead}>Prévia ao vivo de sites de clientes que estão no ar.</p>
          </div>
          <Link href="/portfolio" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Ver portfólio completo <ArrowRightIcon size={14} />
          </Link>
        </Reveal>
        <div className={styles.portfolioGrid}>
          {sites.map((item, i) => (
            <Reveal key={item.id} delay={i * 80}>
              <PortfolioCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section">
        <Reveal className={styles.sectionHead}>
          <div>
            <h2>Especialidade: automação de atendimento para provedores de internet</h2>
            <p className={styles.sectionLead}>
              Integro o IXC Provedor ao OPA Suite com agentes de IA para o provedor resolver o atendimento
              repetitivo sem operador, 24 horas por dia.
            </p>
          </div>
          <Link href={MONIT360_IXC_OPA_URL} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Ver a solução no Monit360 <ArrowRightIcon size={14} />
          </Link>
        </Reveal>
        <div className={styles.highlights} style={{ marginTop: 0 }}>
          {ISP_HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} className={styles.highlightCard} delay={i * 80}>
              <div className={styles.highlightIcon}>
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
        <div className={styles.portfolioGrid} style={{ marginTop: 20 }}>
          {telecomCases.map((item, i) => (
            <Reveal key={item.id} delay={i * 80}>
              <PortfolioCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section">
        <Reveal className={styles.aboutTeaser}>
          <div>
            <div className={styles.sectionHead} style={{ marginBottom: 16 }}>
              <h2>Quem está por trás do código</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 20 }}>
              Sou o Diogo Zura, formado em Análise e Desenvolvimento de Sistemas (ADS), desenvolvedor desde os
              17 anos e fundador do Monit360. Desenvolvo sites, sistemas e automações para empresas — e
              trabalho com provedores de internet como a Grajaú Fibra e a VNT Fibra.
            </p>
            <Link href="/sobre" className="btn btnGhost">
              Conhecer minha trajetória
            </Link>
          </div>
          <div className={styles.aboutCard}>
            <p>
              &ldquo;Tecnologia boa é a que aparece no resultado: mais clientes encontrando sua empresa e menos
              trabalho manual na sua equipe.&rdquo;
            </p>
          </div>
        </Reveal>
      </section>

      <section className="container section">
        <Reveal className={styles.sectionHead}>
          <h2>Perguntas frequentes</h2>
        </Reveal>
        <div className={styles.faq}>
          {homeFaq.map((item) => (
            <details key={item.question} className={styles.faqItem}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className={styles.finalCta}>
          <h2>Vamos colocar sua empresa no próximo nível?</h2>
          <p>Me conta o que você precisa — site, sistema, automação ou posicionamento — e eu te respondo com um caminho.</p>
          <div className={styles.ctaRow} style={{ marginTop: 24 }}>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn" style={{ background: '#fff', color: 'var(--primary)' }}>
              Conversar no WhatsApp
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.finalLink}>
              <MailIcon size={16} /> {CONTACT_EMAIL}
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={styles.finalLink}>
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          </div>
        </div>
        <p className={styles.sitesNote}>
          Precisa de um site? <Link href="/servicos#briefing-site">Monte o briefing em 2 minutos</Link>.
        </p>
      </section>
    </>
  );
}
