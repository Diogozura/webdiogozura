import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { NextSeo } from 'next-seo';
import { ContactCta } from '@/src/components/ContactCta/ContactCta';
import { Faq } from '@/src/components/Faq/Faq';
import { ListaProblemas } from '@/src/components/ListaProblemas/ListaProblemas';
import { PainelLigacao } from '@/src/components/PainelLigacao/PainelLigacao';
import { Solucao, solucoes } from '@/src/data/solucoes';
import { SITE_URL, WHATSAPP_URL } from '@/src/lib/constants';
import { BUSINESS_ID } from '@/src/lib/structuredData';
import styles from '@/styles/Solucao.module.css';

export const getStaticPaths: GetStaticPaths = () => ({
  paths: solucoes.map((s) => ({ params: { slug: s.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ solucao: Solucao }> = ({ params }) => ({
  props: { solucao: solucoes.find((s) => s.slug === params?.slug)! },
});

export default function PaginaSolucao({ solucao }: { solucao: Solucao }) {
  const url = `${SITE_URL}/solucoes/${solucao.slug}`;
  const outras = solucoes.filter((s) => s.slug !== solucao.slug);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: solucao.nome,
        description: solucao.descricaoSeo,
        url,
        provider: { '@id': BUSINESS_ID },
        areaServed: { '@type': 'Country', name: 'Brasil' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Soluções', item: `${SITE_URL}/servicos` },
          { '@type': 'ListItem', position: 3, name: solucao.nome, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <NextSeo
        title={solucao.tituloSeo}
        description={solucao.descricaoSeo}
        canonical={url}
        openGraph={{ url, title: solucao.tituloSeo, description: solucao.descricaoSeo }}
      />
      <Head>
        <script key="servico" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      <section className={`container ${styles.topo}`}>
        <div className={styles.abertura}>
          <h1 className="tituloPagina">{solucao.h1}</h1>
          <div className={styles.apoio}>
            <p className="lead">{solucao.lead}</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn btnPrimary">
              Chamar no WhatsApp
            </a>
          </div>
        </div>
        <PainelLigacao key={solucao.slug} setorInicial={solucao.setor} abas={false} />
      </section>

      <section className="container section">
        <h2 className={`tituloSecao ${styles.titulo}`}>{solucao.tituloLista}</h2>
        <ListaProblemas itens={solucao.itens} />
      </section>

      <section className={styles.nevoa}>
        <div className={`container ${styles.comeco}`}>
          <h2 className="tituloSecao">{solucao.tituloComeco}</h2>
          <ul>
            {solucao.comeco.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={solucao.faq} />

      <nav className={`container ${styles.outras}`} aria-label="Outras soluções">
        <span>Veja também:</span>
        {outras.map((s) => (
          <Link key={s.slug} href={`/solucoes/${s.slug}`} className="link">
            {s.nome}
          </Link>
        ))}
      </nav>

      <ContactCta title={solucao.chamada} />
    </>
  );
}
