import { NextSeo } from 'next-seo';
import { portfolioItems } from '@/src/data/portfolio';
import { PortfolioCard } from '@/src/components/PortfolioCard/PortfolioCard';
import { Reveal } from '@/src/components/Reveal/Reveal';
import styles from '@/styles/Portfolio.module.css';

export default function Portfolio() {
  const sites = portfolioItems.filter((item) => item.category === 'site');
  const complexos = portfolioItems.filter((item) => item.category === 'complexo');

  return (
    <>
      <NextSeo
        title="Portfólio: Provedores de Internet e Sites — Diogo Zura"
        description="Projetos de automação de atendimento para provedores de internet como Grajaú Fibra e VNT Fibra, além de sites institucionais desenvolvidos por Diogo Zura."
        canonical="https://www.diogozura.com/portfolio"
      />

      <section className={`container ${styles.hero}`}>
        <h1 className={styles.title}>Portfólio de automação para provedores e sites</h1>
        <p className={styles.lead}>
          Projetos reais com provedores de internet e empresas de outros segmentos.
        </p>
      </section>

      <section className="container section" style={{ paddingTop: 24 }}>
        <h2 className={styles.groupTitle}>Provedores de internet</h2>
        <p className={styles.groupLead}>Automação de atendimento, processos internos e acompanhamento de resultados para provedores.</p>
        <div className={styles.grid}>
          {complexos.map((item, i) => (
            <Reveal key={item.id} delay={i * 70}>
              <PortfolioCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section" style={{ paddingTop: 0 }}>
        <h2 className={styles.groupTitle}>Sites</h2>
        <p className={styles.groupLead}>Sites institucionais e páginas para profissionais e pequenos negócios.</p>
        <div className={styles.grid}>
          {sites.map((item, i) => (
            <Reveal key={item.id} delay={i * 70}>
              <PortfolioCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
