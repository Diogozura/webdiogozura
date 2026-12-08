import { NextSeo } from 'next-seo';
import { Reveal } from '@/src/components/Reveal/Reveal';
import { ContactCta } from '@/src/components/ContactCta/ContactCta';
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
    age: 'Monit360',
    title: 'Fundador do Monit360',
    text: 'Fundei o Monit360, complemento para provedores que integra IXC Provedor e OPA Suite com agentes de IA, aviso de massiva e 2ª via automática.',
  },
  {
    age: 'Hoje',
    title: 'Tecnologia para empresas de todos os setores',
    text: 'Levo o que aprendi com IA e automação para empresas de saúde, comércio, serviços, indústria e outros setores, para que elas ganhem tempo e economizem.',
  },
];

export default function Sobre() {
  return (
    <>
      <NextSeo
        title="Sobre — Diogo Zura, Tecnologia, IA e Automação para Empresas"
        description="Diogo Zura, formado em Análise e Desenvolvimento de Sistemas e fundador do Monit360, ajuda empresas a ganhar tempo e economizar com IA, automação e sistemas."
        canonical="https://www.diogozura.com/sobre"
        openGraph={{ url: 'https://www.diogozura.com/sobre' }}
      />

      <section className={`container ${styles.hero}`}>
        <h1 className={styles.title}>Diogo Zura</h1>
        <p className={styles.lead}>
          Ajudo empresas a trabalhar menos e economizar mais com tecnologia. Formado em Análise e
          Desenvolvimento de Sistemas, desenvolvedor desde os 17 anos e fundador do Monit360.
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
      <ContactCta />
    </>
  );
}
