import styles from './SitePreview.module.css';

// Mostra o site ao vivo numa "janela de navegador" em miniatura: o iframe é renderizado
// em largura de desktop e reduzido via CSS, sem receber cliques.
export function SitePreview({ url, title }: { url: string; title: string }) {
  const host = new URL(url).host.replace(/^www\./, '');

  return (
    <div className={styles.browser}>
      <div className={styles.bar} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.address}>{host}</span>
      </div>
      <div className={styles.viewport}>
        <iframe
          src={url}
          title={`Prévia do site ${title}`}
          loading="lazy"
          tabIndex={-1}
          sandbox="allow-scripts allow-same-origin"
          className={styles.frame}
        />
      </div>
    </div>
  );
}
