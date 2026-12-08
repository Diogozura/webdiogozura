import { WhatsAppIcon } from '@/src/components/Icons/Icons';
import { PHONE_DISPLAY, WHATSAPP_URL } from '@/src/lib/constants';
import styles from './WhatsAppFloat.module.css';

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className={styles.float}
      aria-label={`Chamar no WhatsApp ${PHONE_DISPLAY}`}
    >
      <WhatsAppIcon size={26} />
      <span className={styles.label}>
        <small>Fale agora</small>
        {PHONE_DISPLAY}
      </span>
    </a>
  );
}
