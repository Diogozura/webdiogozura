import Head from 'next/head';
import type { FaqItem } from '@/src/data/homeFaq';
import styles from './Faq.module.css';

export function Faq({ items, title = 'Antes de chamar' }: { items: FaqItem[]; title?: string }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <section className={`container section ${styles.faq}`}>
      <Head>
        <script key="faq" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>
      <h2 className="tituloSecao">{title}</h2>
      <div className={styles.lista}>
        {items.map((item, i) => (
          <details key={item.question} open={i === 0}>
            <summary>
              {item.question}
              <span aria-hidden="true">+</span>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
