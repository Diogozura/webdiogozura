import { WHATSAPP_URL } from '@/src/lib/constants';
import styles from './ContactCta.module.css';

export function ContactCta({ title = 'Me conte o que mais toma tempo na sua empresa' }: { title?: string }) {
  return (
    <section className={styles.faixa}>
      <div className={`container ${styles.conteudo}`}>
        <h2 className="tituloSecao">{title}</h2>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={`btn ${styles.botao}`}>
          Chamar no WhatsApp
        </a>
      </div>
    </section>
  );
}
