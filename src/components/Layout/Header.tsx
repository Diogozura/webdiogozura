import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Logo } from '@/src/components/Logo/Logo';
import { WHATSAPP_URL } from '@/src/lib/constants';
import styles from './Header.module.css';

const LINKS = [
  { href: '/servicos', label: 'Soluções' },
  { href: '/#como', label: 'Como trabalho' },
  { href: '/portfolio', label: 'Clientes' },
  { href: '/sobre', label: 'Sobre' },
];

export function Header() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const links = LINKS.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setOpen(false)}
      aria-current={router.pathname === link.href ? 'page' : undefined}
      className={styles.navLink}
    >
      {link.label}
    </Link>
  ));

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" onClick={() => setOpen(false)} className={styles.home} aria-label="Diogo Zura, página inicial">
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label="Principal">
          {links}
        </nav>

        <div className={styles.actions}>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={styles.whats}>
            WhatsApp
          </a>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="menu-celular"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M4 4 18 18M18 4 4 18' : 'M3 6H19M3 11H19M3 16H19'} />
            </svg>
          </button>
        </div>
      </div>

      <nav id="menu-celular" className={styles.mobileNav} hidden={!open} aria-label="Menu">
        {links}
      </nav>
    </header>
  );
}
