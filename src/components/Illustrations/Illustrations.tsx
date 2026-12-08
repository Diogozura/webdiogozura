import type { ReactElement } from 'react';
import { CheckIcon, RobotIcon, WhatsAppIcon } from '@/src/components/Icons/Icons';
import styles from './Illustrations.module.css';

// Ilustrações feitas em HTML/CSS: leves, nítidas em qualquer tela e que acompanham
// o tema (claro/escuro) e a cor escolhida no personalizador.

export function ChatIllustration() {
  return (
    <div className={styles.frame} role="img" aria-label="Conversa no WhatsApp respondida por um assistente de IA">
      <div className={styles.chatHead}>
        <span className={styles.avatar}>
          <RobotIcon size={16} />
        </span>
        <div>
          <strong>Atendimento</strong>
          <small>
            <span className={styles.online} /> IA online 24h
          </small>
        </div>
        <WhatsAppIcon size={18} className={styles.waMark} />
      </div>
      <div className={styles.chatBody}>
        <p className={`${styles.bubble} ${styles.in}`}>Oi! Tem horário amanhã?</p>
        <p className={`${styles.bubble} ${styles.out}`}>Tem sim! Prefere às 10h ou às 15h?</p>
        <p className={`${styles.bubble} ${styles.in}`}>10h, por favor</p>
        <div className={`${styles.bubble} ${styles.out} ${styles.attach}`}>
          <span className={styles.fileIcon}>✓</span>
          <span>
            <strong>Agendado</strong>
            <small>Amanhã, 10h · lembrete enviado</small>
          </span>
        </div>
      </div>
    </div>
  );
}

export function FlowIllustration() {
  const steps = ['Pedido chega', 'IA organiza', 'Sistema atualizado'];
  return (
    <div className={styles.frame} role="img" aria-label="Fluxo automático: o pedido chega, a IA organiza e o sistema é atualizado sozinho">
      <div className={styles.flow}>
        {steps.map((step, i) => (
          <div key={step} className={styles.flowStep}>
            <span className={styles.flowNode} data-active={i === 1 ? 'true' : undefined}>
              {i === 1 ? <RobotIcon size={20} /> : i + 1}
            </span>
            <span className={styles.flowLabel}>{step}</span>
          </div>
        ))}
      </div>
      <div className={styles.flowChecks}>
        {['Planilha', 'E-mail', 'ERP'].map((item) => (
          <span key={item} className={styles.chip}>
            <CheckIcon size={12} /> {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DashboardIllustration() {
  const bars = [38, 52, 46, 64, 58, 76, 88];
  return (
    <div className={styles.frame} role="img" aria-label="Painel com os números da empresa em tempo real">
      <div className={styles.dashHead}>
        <strong>Painel da empresa</strong>
        <span className={styles.live}>ao vivo</span>
      </div>
      <div className={styles.kpis}>
        {['Tarefas automáticas', 'Horas poupadas', 'Atendimentos'].map((label) => (
          <div key={label} className={styles.kpi}>
            <small>{label}</small>
            <span className={styles.kpiLine} />
          </div>
        ))}
      </div>
      <div className={styles.bars} aria-hidden="true">
        {bars.map((h, i) => (
          <span key={i} style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }} />
        ))}
      </div>
    </div>
  );
}

export function SiteIllustration() {
  return (
    <div className={styles.frame} role="img" aria-label="Site da empresa aparecendo no topo da busca">
      <div className={styles.browserBar} aria-hidden="true">
        <span />
        <span />
        <span />
        <em>suaempresa.com.br</em>
      </div>
      <div className={styles.siteBody} aria-hidden="true">
        <span className={styles.siteHero} />
        <span className={styles.siteLine} style={{ width: '70%' }} />
        <span className={styles.siteLine} style={{ width: '50%' }} />
        <div className={styles.siteCards}>
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className={styles.searchCard}>
        <span className={styles.searchQuery}>🔍 empresa perto de mim</span>
        <strong>Sua Empresa</strong>
        <small>★★★★★ · Aberto agora</small>
      </div>
    </div>
  );
}

export function HeroIllustration() {
  return (
    <div className={styles.hero} aria-hidden="true">
      <div className={styles.heroMain}>
        <DashboardIllustration />
      </div>
      <div className={styles.heroChat}>
        <ChatIllustration />
      </div>
      <div className={styles.toast}>
        <span className={styles.toastIcon}>
          <CheckIcon size={14} />
        </span>
        Tarefa feita automaticamente
      </div>
    </div>
  );
}

export const ILLUSTRATIONS: Record<string, () => ReactElement> = {
  ia: ChatIllustration,
  automacao: FlowIllustration,
  sistemas: DashboardIllustration,
  sites: SiteIllustration,
};
