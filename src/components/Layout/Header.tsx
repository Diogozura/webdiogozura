import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Logo } from '@/src/components/Logo/Logo';
import { Customizer } from '@/src/components/Customizer/Customizer';
import { WhatsAppIcon } from '@/src/components/Icons/Icons';
import { PHONE_DISPLAY, WHATSAPP_URL } from '@/src/lib/constants';
import styles from './Header.module.css';

const LINKS = [
  { href: '/', label: 'Início' },
  { href: '/servicos', label: 'Soluções' },
  { href: '/portfolio', label: 'Clientes' },
  { href: '/sobre', label: 'Sobre' },
];

export function Header() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.bar}>
          <Link href="/" onClick={() => setOpen(false)} aria-label="Diogo Zura — página inicial">
            <Logo />
          </Link>

          <nav className={styles.nav}>
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${router.pathname === link.href ? styles.navLinkActive : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={styles.phone}>
              <WhatsAppIcon size={18} />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <span className={styles.customizer}>
              <Customizer />
            </span>
            <button
              type="button"
              className={styles.menuButton}
              onClick={() => setOpen((v) => !v)}
              aria-label="Abrir menu"
              aria-expanded={open}
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <div className={`${styles.mobileNav} ${open ? styles.mobileNavOpen : ''}`}>
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={styles.mobileCall}>
            <WhatsAppIcon size={16} /> WhatsApp: {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </header>
  );
}
