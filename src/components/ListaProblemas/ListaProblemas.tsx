import Link from 'next/link';
import styles from './ListaProblemas.module.css';

export type Problema = { problema: string; titulo: string; texto: string; href?: string };

export function ListaProblemas({ itens }: { itens: Problema[] }) {
  return (
    <ul className={styles.lista}>
      {itens.map((item) => (
        <li key={item.titulo}>
          <p className={styles.problema}>{item.problema}</p>
          <div>
            <h3>{item.href ? <Link href={item.href}>{item.titulo}</Link> : item.titulo}</h3>
            <p>{item.texto}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
