import { NextSeo } from 'next-seo';
import { portfolioItems } from '@/src/data/portfolio';
import { PortfolioCard } from '@/src/components/PortfolioCard/PortfolioCard';
import { Reveal } from '@/src/components/Reveal/Reveal';
import { ContactCta } from '@/src/components/ContactCta/ContactCta';
import styles from '@/styles/Portfolio.module.css';

export default function Portfolio() {
  const sites = portfolioItems.filter((item) => item.category === 'site');
  const complexos = portfolioItems.filter((item) => item.category === 'complexo');

  return (
    <>
      <NextSeo
        title="Clientes e Projetos — Diogo Zura Tecnologia para Empresas"
        description="Projetos no ar para empresas de vários setores: saúde, comércio, fitness, marketing e telecom. Sites, automação e atendimento com IA."
        canonical="https://www.diogozura.com/portfolio"
        openGraph={{ url: 'https://www.diogozura.com/portfolio' }}
      />

      <section className={`container ${styles.hero}`}>
        <h1 className={styles.title}>Empresas que já usam</h1>
        <p className={styles.lead}>
          Projetos reais, no ar e funcionando.
        </p>
      </section>

      <section className="container section" style={{ paddingTop: 24 }}>
        <h2 className={styles.groupTitle}>Sites</h2>
        <p className={styles.groupLead}>Saúde, comércio, fitness, marketing: sites no ar para empresas de vários setores.</p>
        <div className={styles.grid}>
          {sites.map((item, i) => (
            <Reveal key={item.id} delay={i * 70}>
              <PortfolioCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <h2 className={styles.groupTitle}>Automação e IA</h2>
        <p className={styles.groupLead}>Atendimento com IA, processos internos e acompanhamento de resultados.</p>
        <div className={styles.grid}>
          {complexos.map((item, i) => (
            <Reveal key={item.id} delay={i * 70}>
              <PortfolioCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
