import Image from 'next/image';
import { NextSeo } from 'next-seo';
import { ContactCta } from '@/src/components/ContactCta/ContactCta';
import { SITE_URL } from '@/src/lib/constants';
import styles from '@/styles/Sobre.module.css';

const PAGE_URL = `${SITE_URL}/sobre`;
const TITLE = 'Quem é Diogo Zura, desenvolvedor em Cotia, SP';
const DESCRIPTION =
  'Desenvolvedor desde os 17 anos, formado em Análise e Desenvolvimento de Sistemas e fundador do Monit360. Cuido da tecnologia de empresas de vários setores.';

const TRAJETORIA = [
  {
    marco: '17 anos',
    titulo: 'Equipe de tecnologia da escola',
    texto: 'Comecei a desenvolver no ensino médio, ajudando em projetos da escola.',
  },
  {
    marco: '18 anos',
    titulo: 'Primeiro projeto de empresa',
    texto: 'Saí dos projetos de estudo e trabalhei em um projeto real, com prazo e cliente.',
  },
  {
    marco: '19 a 20 anos',
    titulo: 'Estágio em RH',
    texto: 'Aprendi como uma empresa funciona fora da TI, e onde a rotina trava.',
  },
  {
    marco: 'Depois dos 20',
    titulo: 'Projetos independentes',
    texto: 'Atendi pela Workana clientes com necessidades bem diferentes entre si.',
  },
  {
    marco: 'Formação',
    titulo: 'Análise e Desenvolvimento de Sistemas',
    texto: 'A graduação deu a base técnica para desenvolver sites, sistemas e automações.',
  },
  {
    marco: 'Telecom',
    titulo: 'Grajaú Fibra e VNT Fibra',
    texto: 'Melhorei fluxos de atendimento, automatizei processos internos e acompanhei os resultados da operação.',
  },
  {
    marco: 'Monit360',
    titulo: 'Fundador',
    texto: 'Complemento para provedores que integra IXC Provedor e OPA Suite com agentes de IA, aviso de massiva e segunda via automática.',
  },
  {
    marco: 'Hoje',
    titulo: 'Tecnologia para empresas de vários setores',
    texto: 'Levo o que aprendi com automação e IA para empresas de saúde, comércio, serviços e indústria.',
  },
];

export default function Sobre() {
  return (
    <>
      <NextSeo
        title={TITLE}
        description={DESCRIPTION}
        canonical={PAGE_URL}
        openGraph={{ url: PAGE_URL, title: TITLE, description: DESCRIPTION }}
      />

      <section className={`container ${styles.topo}`}>
        <div className={styles.texto}>
          <h1 className="tituloPagina">Diogo Zura</h1>
          <p className="lead">
            Cuido da tecnologia de empresas que não têm equipe de TI. Aproveito os sistemas que elas já usam, ligo um ao
            outro e automatizo o que é repetido.
          </p>
          <p className="lead">
            Trabalho de Cotia, SP, para empresas de todo o Brasil. Quem conversa com você é quem faz o trabalho.
          </p>
        </div>
        <Image
          src="/diogo-zura.jpg"
          alt="Diogo Zura"
          width={960}
          height={1200}
          priority
          sizes="(max-width: 760px) 100vw, 420px"
          className={styles.foto}
        />
      </section>

      <section className={`container section ${styles.trajetoria}`}>
        <h2 className="tituloSecao">Trajetória</h2>
        <dl>
          {TRAJETORIA.map((item) => (
            <div key={item.marco}>
              <dt>{item.marco}</dt>
              <dd>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <ContactCta />
    </>
  );
}
