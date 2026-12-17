import { CSSProperties, useState } from 'react';
import { SetorId, setores } from '@/src/data/setores';
import styles from './PainelLigacao.module.css';

const CORES = ['#ffb81c', '#7fb2ff', '#ffffff'];
const TOPO = [125, 375, 625, 875];
const BASE = [166.7, 500, 833.3];

type Props = {
  setorInicial?: SetorId;
  /** Sem abas, o painel mostra só o setor inicial. */
  abas?: boolean;
};

export function PainelLigacao({ setorInicial = 'comercio', abas = true }: Props) {
  const [id, setId] = useState<SetorId>(setorInicial);
  const setor = setores.find((s) => s.id === id) ?? setores[0];

  return (
    <div className={styles.painel}>
      {abas && (
        <div role="group" aria-label="Escolha o setor" className={styles.abas}>
          {setores.map((s) => (
            <button key={s.id} type="button" aria-pressed={s.id === id} onClick={() => setId(s.id)}>
              {s.nome}
            </button>
          ))}
        </div>
      )}

      <p className={styles.legenda}>O que a empresa já usa, e continua usando</p>
      <ul className={styles.usa}>
        {setor.usa.map((nome) => (
          <li key={nome}>
            <span className={styles.sistema}>{nome}</span>
            <span className={styles.porta} aria-hidden="true" />
          </li>
        ))}
      </ul>

      {/* A chave refaz o desenho a cada troca de setor, e os cabos descem de novo. */}
      <svg key={setor.id} className={styles.cabos} viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
        {setor.liga.map(([de, para]) => (
          <path
            key={`${de}-${para}`}
            d={`M${TOPO[de]} 0C${TOPO[de]} 130 ${BASE[para]} 70 ${BASE[para]} 200`}
            stroke={CORES[para]}
          />
        ))}
      </svg>

      <ul className={styles.passa} aria-live="polite">
        {setor.passa.map((texto, i) => (
          <li key={texto} style={{ '--cabo': CORES[i] } as CSSProperties}>
            <span className={styles.plugue} aria-hidden="true" />
            <span className={styles.resultado}>{texto}</span>
          </li>
        ))}
      </ul>
      <p className={styles.legendaFinal}>
        O que passa a acontecer sozinho. São exemplos: o desenho do seu caso sai da primeira conversa.
      </p>
    </div>
  );
}
