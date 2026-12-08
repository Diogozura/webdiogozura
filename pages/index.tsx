import Head from 'next/head';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import { serviceItems } from '@/src/data/services';
import { homeFaq } from '@/src/data/homeFaq';
import { ClientLogos } from '@/src/components/ClientLogos/ClientLogos';
import { PortfolioCard } from '@/src/components/PortfolioCard/PortfolioCard';
import { portfolioItems } from '@/src/data/portfolio';
import { Reveal } from '@/src/components/Reveal/Reveal';
import { HeroIllustration, ILLUSTRATIONS } from '@/src/components/Illustrations/Illustrations';
import {
  ArrowRightIcon,
  ClockIcon,
  CoinIcon,
  MailIcon,
  PlugIcon,
  RobotIcon,
  WhatsAppIcon,
} from '@/src/components/Icons/Icons';
import { CONTACT_EMAIL, PHONE_DISPLAY, SITE_URL, WHATSAPP_URL } from '@/src/lib/constants';
import styles from '@/styles/Home.module.css';

const sites = portfolioItems.filter((item) => item.category === 'site');

const SECTORS = [
  { emoji: '🏥', label: 'Clínicas e saúde' },
  { emoji: '🛍️', label: 'Comércio e lojas' },
  { emoji: '💼', label: 'Escritórios e serviços' },
  { emoji: '🏗️', label: 'Construção e indústria' },
  { emoji: '🍽️', label: 'Restaurantes' },
  { emoji: '🏋️', label: 'Academias e bem-estar' },
  { emoji: '🎓', label: 'Educação' },
  { emoji: '📡', label: 'Provedores de internet' },
];

const BENEFITS = [
  { icon: ClockIcon, title: 'Mais tempo', text: 'Sua equipe livre do trabalho repetitivo' },
  { icon: CoinIcon, title: 'Menos custo', text: 'Economia que aparece no fim do mês' },
  { icon: RobotIcon, title: 'IA 24h', text: 'Clientes atendidos a qualquer hora' },
  { icon: PlugIcon, title: 'Sem trocar nada', text: 'Funciona com os sistemas que você já usa' },
];

const STEPS = [
  { title: 'Conversa', text: 'Você conta onde sua empresa perde tempo.' },
  { title: 'Plano', text: 'Você recebe o que dá para automatizar e quanto economiza.' },
  { title: 'Pronto', text: 'A solução é implantada e o resultado é acompanhado.' },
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
        title="Diogo Zura — Tecnologia, IA e Automação para Empresas"
        description="IA, automação e sistemas para sua empresa ganhar tempo e economizar. Atendimento com IA no WhatsApp, automação de processos e integrações. WhatsApp: (11) 92700-1508."
        canonical={SITE_URL}
        openGraph={{ url: SITE_URL }}
      />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }} />
      </Head>

      {/* Topo */}
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroText}>
          <span className={styles.badge}>Tecnologia para empresas</span>
          <h1 className={styles.title}>
            Sua empresa <span className="gradientText">trabalhando menos</span> e economizando mais
          </h1>
          <p className={styles.subtitle}>IA, automação e sistemas que tiram o trabalho repetitivo da sua equipe.</p>
          <div className={styles.ctaRow}>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={`btn ${styles.btnWhats}`}>
              <WhatsAppIcon size={20} /> Chamar no WhatsApp
            </a>
          </div>
        </div>
        <div className={styles.heroArt}>
          <HeroIllustration />
        </div>
      </section>

      {/* Benefícios */}
      <section className="container">
        <ul className={styles.benefits}>
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <span className={styles.benefitIcon}>
                <Icon size={24} />
              </span>
              <div>
                <strong>{title}</strong>
                <span>{text}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Soluções */}
      <section className="container section">
        <Reveal className={styles.sectionHead}>
          <h2>Como a tecnologia ajuda sua empresa</h2>
        </Reveal>
        <div className={styles.solutions}>
          {serviceItems.map((service, i) => {
            const Art = ILLUSTRATIONS[service.id];
            return (
              <Reveal key={service.id} delay={i * 80}>
                <Link href={`/servicos#${service.id}`} className={styles.solutionCard}>
                  <div className={styles.solutionArt}>{Art && <Art />}</div>
                  <h3>{service.title}</h3>
                  <p>{service.short}</p>
                  <span className={styles.cardLink}>
                    Saiba mais <ArrowRightIcon size={14} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Como funciona */}
      <section className={styles.band}>
        <div className="container section">
          <Reveal className={styles.sectionHead}>
            <h2>Simples assim</h2>
          </Reveal>
          <div className={styles.steps}>
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 100} className={styles.step}>
                <span className={styles.stepNumber}>{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
          <div className={styles.center}>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={`btn ${styles.btnWhats}`}>
              <WhatsAppIcon size={20} /> Começar pela conversa
            </a>
          </div>
        </div>
      </section>

      {/* Setores */}
      <section className="container section" style={{ paddingBottom: 0 }}>
        <Reveal className={styles.sectionHead}>
          <h2>Para empresas de todos os setores</h2>
        </Reveal>
        <ul className={styles.sectors}>
          {SECTORS.map((sector) => (
            <li key={sector.label}>
              <span aria-hidden="true">{sector.emoji}</span>
              {sector.label}
            </li>
          ))}
        </ul>
      </section>

      {/* Sites */}
      <section className="container section">
        <Reveal className={styles.sectionHead}>
          <h2>Sites no ar</h2>
          <Link href="/portfolio" className={styles.headLink}>
            Ver todos os projetos <ArrowRightIcon size={14} />
          </Link>
        </Reveal>
        <div className={styles.sitesGrid}>
          {sites.map((item, i) => (
            <Reveal key={item.id} delay={i * 80}>
              <PortfolioCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Clientes */}
      <section className="container section">
        <Reveal className={styles.sectionHead}>
          <h2>Empresas que já usam</h2>
          <Link href="/portfolio" className={styles.headLink}>
            Ver projetos <ArrowRightIcon size={14} />
          </Link>
        </Reveal>
        <ClientLogos />
      </section>

      {/* Perguntas */}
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

      {/* Contato */}
      <section className="container" style={{ paddingBottom: 96 }}>
        <div className={styles.finalCta}>
          <h2>Vamos conversar sobre sua empresa?</h2>
        
          <p>Atendimento por mensagem no WhatsApp. A resposta é rápida.</p>
          <div className={styles.ctaRow} style={{ justifyContent: 'center' }}>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={`btn ${styles.btnWhite}`}>
              <WhatsAppIcon size={20} /> Chamar no WhatsApp
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.finalLink}>
              <MailIcon size={16} /> {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
