import Image from 'next/image';
import { portfolioItems } from '@/src/data/portfolio';
import styles from './ClientLogos.module.css';

export function ClientLogos() {
  return (
    <ul className={styles.list}>
      {portfolioItems
        .filter((item) => item.logo)
        .map((item) => (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className={styles.logo}
              data-bg={item.logoBg}
              title={item.title}
            >
              <Image src={item.logo!} alt={item.title} width={96} height={64} style={{ objectFit: 'contain' }} />
            </a>
          </li>
        ))}
    </ul>
  );
}
