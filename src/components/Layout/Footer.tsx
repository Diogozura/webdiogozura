import Link from 'next/link';
import { Logo } from '@/src/components/Logo/Logo';
import { InstagramIcon, LinkedinIcon, MailIcon, WhatsAppIcon } from '@/src/components/Icons/Icons';
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  PHONE_DISPLAY,
  WHATSAPP_URL,
} from '@/src/lib/constants';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.row}>
          <div className={styles.col}>
            <Logo />
            <p>Tecnologia para empresas: IA, automação e sistemas para ganhar tempo e economizar.</p>
            <p>Cotia, SP · Atendimento em todo o Brasil</p>
          </div>

          <nav className={styles.links} aria-label="Páginas">
            <strong>Navegação</strong>
            <Link href="/servicos">Soluções</Link>
            <Link href="/portfolio">Clientes</Link>
            <Link href="/sobre">Sobre</Link>
          </nav>

          <nav className={styles.links} aria-label="Contato">
            <strong>Contato</strong>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={styles.phoneBig}>
              <WhatsAppIcon size={18} /> {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <MailIcon size={16} /> {CONTACT_EMAIL}
            </a>
            <span className={styles.social}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram">
                <InstagramIcon size={18} />
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
            </span>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Diogo Zura · CNPJ 63.778.205/0001-12</span>
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
