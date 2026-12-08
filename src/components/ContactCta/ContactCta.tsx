import { WhatsAppIcon } from '@/src/components/Icons/Icons';
import { PHONE_DISPLAY, WHATSAPP_URL } from '@/src/lib/constants';
import styles from './ContactCta.module.css';

export function ContactCta({ title = 'Vamos conversar sobre sua empresa?' }: { title?: string }) {
  return (
    <section className="container" style={{ paddingBottom: 96 }}>
      <div className={styles.box}>
        <h2>{title}</h2>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={styles.phone}>
          <WhatsAppIcon size={30} /> {PHONE_DISPLAY}
        </a>
        <span className={styles.call}>Atendimento por mensagem no WhatsApp</span>
      </div>
    </section>
  );
}
