import { NextSeo } from 'next-seo';
import { ContactCta } from '@/src/components/ContactCta/ContactCta';
import { PortfolioCard } from '@/src/components/PortfolioCard/PortfolioCard';
import { portfolioItems } from '@/src/data/portfolio';
import { SITE_URL } from '@/src/lib/constants';
import styles from '@/styles/Portfolio.module.css';

const PAGE_URL = `${SITE_URL}/portfolio`;
const TITLE = 'Clientes e projetos no ar | Diogo Zura';
const DESCRIPTION =
  'Automação de atendimento para provedores de internet e sites no ar para empresas de saúde, comércio, fitness e marketing.';

export default function Portfolio() {
  const projetos = portfolioItems.filter((item) => item.category === 'complexo');
  const sites = portfolioItems.filter((item) => item.category === 'site');

  return (
    <>
      <NextSeo
        title={TITLE}
        description={DESCRIPTION}
        canonical={PAGE_URL}
        openGraph={{ url: PAGE_URL, title: TITLE, description: DESCRIPTION }}
      />

      <section className={`container ${styles.topo}`}>
        <h1 className="tituloPagina">Trabalho no ar</h1>
        <p className="lead">Projetos reais, no ar e funcionando. Clique no nome para visitar.</p>
      </section>

      <section className={`container ${styles.grupo}`}>
        <h2 className="tituloSecao">Automação e atendimento</h2>
        <div className={styles.grid}>
          {projetos.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className={`container ${styles.grupo}`}>
        <h2 className="tituloSecao">Sites</h2>
        <div className={styles.grid}>
          {sites.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
