import Link from 'next/link';
import { Logo } from '@/src/components/Logo/Logo';
import { solucoes } from '@/src/data/solucoes';
import { CONTACT_EMAIL, INSTAGRAM_URL, LINKEDIN_URL, WHATSAPP_URL } from '@/src/lib/constants';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.row}`}>
        <div className={styles.marca}>
          <Logo />
          <p>
            Tecnologia para empresas
            <br />
            Cotia, SP, com atendimento em todo o Brasil
          </p>
        </div>

        <nav className={styles.links} aria-label="Soluções">
          {solucoes.map((s) => (
            <Link key={s.slug} href={`/solucoes/${s.slug}`}>
              {s.nome}
            </Link>
          ))}
          <Link href="/servicos">Todas as soluções</Link>
        </nav>

        <nav className={styles.links} aria-label="Contato">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </nav>
      </div>
      <div className={`container ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} Diogo Zura. CNPJ 63.778.205/0001-12</span>
        <Link href="/politica-de-privacidade">Política de Privacidade</Link>
      </div>
    </footer>
  );
}
