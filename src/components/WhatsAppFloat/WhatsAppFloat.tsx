import { WhatsAppIcon } from '@/src/components/Icons/Icons';
import { WHATSAPP_URL } from '@/src/lib/constants';
import styles from './WhatsAppFloat.module.css';

/** Só no celular: no computador o botão do topo já fica sempre visível. */
export function WhatsAppFloat() {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={styles.float} aria-label="Chamar no WhatsApp">
      <WhatsAppIcon size={28} />
    </a>
  );
}
