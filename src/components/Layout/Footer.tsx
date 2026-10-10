import Link from 'next/link';
import { Logo } from '@/src/components/Logo/Logo';
import { ChatIcon, InstagramIcon, LinkedinIcon, MailIcon } from '@/src/components/Icons/Icons';
import { INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL } from '@/src/lib/constants';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.row}>
          <div className={styles.col}>
            <Logo />
            <p style={{ marginTop: 12, maxWidth: 320 }}>
              Sites para empresas, posicionamento na internet, sistemas sob medida e automação de processos — com especialidade em provedores de internet. Base em Cotia, SP, atendimento remoto para todo o Brasil.
            </p>
          </div>

          <nav className={styles.links}>
            <Link href="https://www.monit360.solutions/ixc-opa-suite">IXC + OPA Suite</Link>
            <Link href="/servicos">Serviços</Link>
            <Link href="/portfolio">Portfólio</Link>
            {/* <Link href="/consultoria">Consultoria</Link> */}
            <Link href="/sobre">Sobre mim</Link>
          </nav>

          <nav className={styles.links}>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <ChatIcon size={16} /> WhatsApp
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              <InstagramIcon size={16} /> Instagram
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a href="mailto:contato@diogozura.com">
              <MailIcon size={16} /> contato@diogozura.com
            </a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} Diogo Zura</span>
          <span>CNPJ 63.778.205/0001-12</span>
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
        </div>
      </div>
    </footer>
  );
}
