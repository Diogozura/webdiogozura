import { NextSeo } from 'next-seo';
import { Reveal } from '@/src/components/Reveal/Reveal';
import styles from '@/styles/Sobre.module.css';

const TIMELINE = [
  {
    age: '17',
    title: 'Início na escola',
    text: 'Comecei a desenvolver e passei a fazer parte da equipe de tecnologia da escola, ajudando em diversos projetos no ensino médio.',
  },
  {
    age: '18',
    title: 'Primeiro projeto de empresa',
    text: 'Tive meu primeiro contato com um projeto real de empresa, saindo dos projetos de estudo para o mercado.',
  },
  {
    age: '19-20',
    title: 'Estágio em RH',
    text: 'Trabalhei como estagiário em uma empresa de RH, ganhando experiência além do TI e uma visão mais ampla de negócio.',
  },
  {
    age: '20+',
    title: 'Freelas na Workana',
    text: 'Me arrisquei na Workana, pegando projetos bem diferentes do escopo tradicional e ampliando minha experiência.',
  },
  {
    age: 'ADS',
    title: 'Formação em Análise e Desenvolvimento de Sistemas',
    text: 'Me formei em Análise e Desenvolvimento de Sistemas (ADS), consolidando a base técnica para desenvolver sites, sistemas e automações para empresas.',
  },
  {
    age: 'Telecom',
    title: 'Provedores de internet',
    text: 'Comecei a trabalhar com provedores como a Grajaú Fibra e a VNT Fibra, melhorando fluxos de atendimento, automatizando processos internos e acompanhando resultados da operação.',
  },
  {
    age: 'Hoje',
    title: 'Fundador do Monit360',
    text: 'Fundei o Monit360, complemento para provedores que integra IXC Provedor e OPA Suite com agentes de IA, aviso de massiva e 2ª via automática.',
  },
];

export default function Sobre() {
  return (
    <>
      <NextSeo
        title="Sobre Diogo Zura — Desenvolvedor, Formado em ADS e Fundador do Monit360"
        description="Diogo Zura é formado em Análise e Desenvolvimento de Sistemas (ADS), desenvolvedor desde os 17 anos e fundador do Monit360. Desenvolve sites, sistemas e automações para empresas e é especialista em provedores de internet."
        canonical="https://www.diogozura.com/sobre"
      />

      <section className={`container ${styles.hero}`}>
        <h1 className={styles.title}>Diogo Zura</h1>
        <p className={styles.lead}>
          Formado em Análise e Desenvolvimento de Sistemas, desenvolvedor desde os 17 anos e fundador do
          Monit360. Faço sites, sistemas e automações para empresas, e sou especialista em automação de
          atendimento para provedores de internet. Essa é a jornada até aqui.
        </p>
      </section>

      <section className="container section">
        <div className={styles.timeline}>
          {TIMELINE.map((item, i) => (
            <Reveal key={item.age} className={styles.item} delay={i * 70}>
              <span className={styles.age}>{item.age}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
