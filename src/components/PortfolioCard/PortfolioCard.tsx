import Image from 'next/image';
import { PortfolioItem } from '@/src/data/portfolio';
import styles from './PortfolioCard.module.css';

/** Site entregue: captura da página e link. Projeto sem captura: só texto. */
export function PortfolioCard({ item }: { item: PortfolioItem }) {
  return (
    <article className={styles.card}>
      {item.captura && (
        <Image
          src={item.captura}
          alt={`Página inicial do site ${item.title}`}
          width={800}
          height={511}
          sizes="(max-width: 900px) 100vw, 600px"
          className={styles.captura}
        />
      )}
      <h3 className={item.captura ? undefined : styles.grande}>
        <a href={item.url} target="_blank" rel="noreferrer" className="link">
          {item.title}
        </a>
      </h3>
      <p>{item.description}</p>
    </article>
  );
}
